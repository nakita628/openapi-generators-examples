import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestBulkSendWithTemplateRequestSchema,
  SignatureRequestCreateEmbeddedRequestSchema,
  SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestEditRequestSchema,
  SignatureRequestEditEmbeddedRequestSchema,
  SignatureRequestEditEmbeddedWithTemplateRequestSchema,
  SignatureRequestEditWithTemplateRequestSchema,
  SignatureRequestRemindRequestSchema,
  SignatureRequestSendRequestSchema,
  SignatureRequestSendWithTemplateRequestSchema,
  SignatureRequestUpdateRequestSchema,
  SubBulkSignerListCustomFieldSchema,
  SubCCSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubSignatureRequestTemplateSignerSchema,
  BulkSendJobSendResponseSchema,
  ErrorResponseSchema,
  FileResponseSchema,
  FileResponseDataUriSchema,
  SignatureRequestGetResponseSchema,
  SignatureRequestListResponseSchema,
} from '../components'

export const signatureRequestHandler = new Hono()
  .post(
    '/signature_request/bulk_create_embedded_with_template',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Embedded Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter to be signed in an embedded iFrame. These embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Only available for Standard plan and higher.',
      operationId: 'signatureRequestBulkCreateEmbeddedWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(BulkSendJobSendResponseSchema),
              examples: {
                example: {
                  $ref: '#/components/examples/SignatureRequestBulkCreateEmbeddedWithTemplateResponse',
                },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema),
    validator(
      'form',
      z.object({
        template_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        signer_file: z
          .file()
          .meta({
            description:
              "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
          })
          .exactOptional(),
        signer_list: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                custom_fields: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SubBulkSignerListCustomFieldSchema),
                  )
                  .meta({ description: 'An array of custom field values.' })
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SubSignatureRequestTemplateSignerSchema),
                  )
                  .meta({
                    description:
                      'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                  })
                  .exactOptional(),
                metadata: z
                  .record(z.string(), z.any())
                  .meta({
                    description:
                      "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubCCSchema),
          )
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/bulk_send_with_template',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter.\n\n**NOTE:** Only available for Standard plan and higher.',
      operationId: 'signatureRequestBulkSendWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(BulkSendJobSendResponseSchema),
              examples: {
                example: {
                  $ref: '#/components/examples/SignatureRequestBulkSendWithTemplateResponse',
                },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('json', SignatureRequestBulkSendWithTemplateRequestSchema),
    validator(
      'form',
      z.object({
        template_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        signer_file: z
          .file()
          .meta({
            description:
              "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
          })
          .exactOptional(),
        signer_list: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                custom_fields: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SubBulkSignerListCustomFieldSchema),
                  )
                  .meta({ description: 'An array of custom field values.' })
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SubSignatureRequestTemplateSignerSchema),
                  )
                  .meta({
                    description:
                      'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                  })
                  .exactOptional(),
                metadata: z
                  .record(z.string(), z.any())
                  .meta({
                    description:
                      "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubCCSchema),
          )
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
          })
          .exactOptional(),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/cancel/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Cancel Incomplete Signature Request',
      description:
        'Cancels an incomplete signature request. This action is **not reversible**.\n\nThe request will be canceled and signers will no longer be able to sign. If they try to access the signature request they will receive a HTTP 410 status code indicating that the resource has been deleted. Cancelation is asynchronous and a successful call to this endpoint will return an empty 200 OK response if the signature request is eligible to be canceled and has been successfully queued.\n\nThis 200 OK response does not indicate a successful cancelation of the signature request itself. The cancelation is confirmed via the `signature_request_canceled` event. It is recommended that a [callback handler](/api/reference/tag/Callbacks-and-Events) be implemented to listen for the `signature_request_canceled` event. This callback will be sent only when the cancelation has completed successfully. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the [API Dashboard](https://app.hellosign.com/apidashboard) and retry the cancelation if necessary.\n\nTo be eligible for cancelation, a signature request must have been sent successfully, must not yet have been signed by all signers, and you must either be the sender or own the API app under which it was sent. A partially signed signature request can be canceled.\n\n**NOTE:** To remove your access to a completed signature request, use the endpoint: `POST /signature_request/remove/[:signature_request_id]`.',
      operationId: 'signatureRequestCancel',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: { 'application/json': {} },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/create_embedded',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request',
      description:
        'Creates a new SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      operationId: 'signatureRequestCreateEmbedded',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestCreateEmbeddedResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('json', SignatureRequestCreateEmbeddedRequestSchema),
    validator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z.string().meta({ description: 'The name of the signer.' }),
                email_address: z.email().meta({ description: 'The email address of the signer.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The order the signer is required to sign in.' }),
                  )
                  .exactOptional(),
                pin: z
                  .string()
                  .min(4)
                  .max(12)
                  .meta({
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  })
                  .exactOptional(),
                sms_phone_number: z
                  .string()
                  .meta({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  })
                  .exactOptional(),
                sms_phone_number_type: z
                  .enum(['authentication', 'delivery'])
                  .meta({
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                group: z.string().meta({ description: 'The name of the group.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                      }),
                  )
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        name: z.string().meta({ description: 'The name of the signer.' }),
                        email_address: z
                          .email()
                          .meta({ description: 'The email address of the signer.' }),
                        order: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable()
                              .meta({
                                description: 'The order the signer is required to sign in.',
                              }),
                          )
                          .exactOptional(),
                        pin: z
                          .string()
                          .min(4)
                          .max(12)
                          .meta({
                            description:
                              "The 4- to 12-character access code that will secure this signer's signature page.",
                          })
                          .exactOptional(),
                        sms_phone_number: z
                          .string()
                          .meta({
                            description:
                              "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          })
                          .exactOptional(),
                        sms_phone_number_type: z
                          .enum(['authentication', 'delivery'])
                          .meta({
                            description:
                              'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          })
          .exactOptional(),
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                instructions: z
                  .string()
                  .meta({ description: 'The instructions for uploading the attachment.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of attachment.' }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({ description: 'Determines if the attachment must be uploaded.' })
                  .exactOptional(),
                signer_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  }),
              }),
            ),
          )
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubFormFieldGroupSchema),
          )
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: z
                  .string()
                  .default('AND')
                  .meta({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                triggers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                            }),
                          operator: z
                            .enum(['any', 'is', 'match', 'none', 'not'])
                            .meta({
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            })
                            .exactOptional(),
                          values: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            })
                            .exactOptional(),
                        }),
                      )
                      .length(1),
                  )
                  .meta({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                actions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          field_id: z
                            .string()
                            .meta({
                              description:
                                '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            })
                            .exactOptional(),
                          group_id: z
                            .string()
                            .meta({
                              description:
                                '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            })
                            .exactOptional(),
                          hidden: z
                            .stringbool()
                            .meta({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: z.enum(['change-field-visibility', 'change-group-visibility']),
                        }),
                      )
                      .min(1),
                  )
                  .meta({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  document_index: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    }),
                  api_id: z
                    .string()
                    .meta({
                      description:
                        'An identifier for the field that is unique across all documents in the request.',
                    }),
                  height: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name for the field.' })
                    .exactOptional(),
                  page: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                        }),
                    )
                    .exactOptional(),
                  required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                  signer: z
                    .string()
                    .meta({
                      description:
                        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    }),
                  type: z.string(),
                  width: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  x: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                  y: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                })
                .meta({
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                }),
            ),
          )
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        populate_auto_fill_fields: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/create_embedded_with_template',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request with Template',
      description:
        'Creates a new SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      operationId: 'signatureRequestCreateEmbeddedWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: {
                  $ref: '#/components/examples/SignatureRequestCreateEmbeddedWithTemplateResponse',
                },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('json', SignatureRequestCreateEmbeddedWithTemplateRequestSchema),
    validator(
      'form',
      z.object({
        template_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubCCSchema),
          )
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubSignatureRequestTemplateSignerSchema),
          )
          .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        populate_auto_fill_fields: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signature_request/edit/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Edit Signature Request',
      description:
        'Edits and sends a SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEdit',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/SignatureRequestSendResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestEditRequestSchema),
    validator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z.string().meta({ description: 'The name of the signer.' }),
                email_address: z.email().meta({ description: 'The email address of the signer.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The order the signer is required to sign in.' }),
                  )
                  .exactOptional(),
                pin: z
                  .string()
                  .min(4)
                  .max(12)
                  .meta({
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  })
                  .exactOptional(),
                sms_phone_number: z
                  .string()
                  .meta({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  })
                  .exactOptional(),
                sms_phone_number_type: z
                  .enum(['authentication', 'delivery'])
                  .meta({
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                group: z.string().meta({ description: 'The name of the group.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                      }),
                  )
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        name: z.string().meta({ description: 'The name of the signer.' }),
                        email_address: z
                          .email()
                          .meta({ description: 'The email address of the signer.' }),
                        order: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable()
                              .meta({
                                description: 'The order the signer is required to sign in.',
                              }),
                          )
                          .exactOptional(),
                        pin: z
                          .string()
                          .min(4)
                          .max(12)
                          .meta({
                            description:
                              "The 4- to 12-character access code that will secure this signer's signature page.",
                          })
                          .exactOptional(),
                        sms_phone_number: z
                          .string()
                          .meta({
                            description:
                              "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          })
                          .exactOptional(),
                        sms_phone_number_type: z
                          .enum(['authentication', 'delivery'])
                          .meta({
                            description:
                              'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          })
          .exactOptional(),
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                instructions: z
                  .string()
                  .meta({ description: 'The instructions for uploading the attachment.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of attachment.' }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({ description: 'Determines if the attachment must be uploaded.' })
                  .exactOptional(),
                signer_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  }),
              }),
            ),
          )
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
          })
          .exactOptional(),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubFormFieldGroupSchema),
          )
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: z
                  .string()
                  .default('AND')
                  .meta({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                triggers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                            }),
                          operator: z
                            .enum(['any', 'is', 'match', 'none', 'not'])
                            .meta({
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            })
                            .exactOptional(),
                          values: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            })
                            .exactOptional(),
                        }),
                      )
                      .length(1),
                  )
                  .meta({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                actions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          field_id: z
                            .string()
                            .meta({
                              description:
                                '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            })
                            .exactOptional(),
                          group_id: z
                            .string()
                            .meta({
                              description:
                                '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            })
                            .exactOptional(),
                          hidden: z
                            .stringbool()
                            .meta({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: z.enum(['change-field-visibility', 'change-group-visibility']),
                        }),
                      )
                      .min(1),
                  )
                  .meta({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  document_index: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    }),
                  api_id: z
                    .string()
                    .meta({
                      description:
                        'An identifier for the field that is unique across all documents in the request.',
                    }),
                  height: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name for the field.' })
                    .exactOptional(),
                  page: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                        }),
                    )
                    .exactOptional(),
                  required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                  signer: z
                    .string()
                    .meta({
                      description:
                        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    }),
                  type: z.string(),
                  width: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  x: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                  y: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                })
                .meta({
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                }),
            ),
          )
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        is_eid: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signature_request/edit_embedded/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Edit Embedded Signature Request',
      description:
        'Edits a SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEditEmbedded',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestCreateEmbeddedResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestEditEmbeddedRequestSchema),
    validator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z.string().meta({ description: 'The name of the signer.' }),
                email_address: z.email().meta({ description: 'The email address of the signer.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The order the signer is required to sign in.' }),
                  )
                  .exactOptional(),
                pin: z
                  .string()
                  .min(4)
                  .max(12)
                  .meta({
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  })
                  .exactOptional(),
                sms_phone_number: z
                  .string()
                  .meta({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  })
                  .exactOptional(),
                sms_phone_number_type: z
                  .enum(['authentication', 'delivery'])
                  .meta({
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                group: z.string().meta({ description: 'The name of the group.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                      }),
                  )
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        name: z.string().meta({ description: 'The name of the signer.' }),
                        email_address: z
                          .email()
                          .meta({ description: 'The email address of the signer.' }),
                        order: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable()
                              .meta({
                                description: 'The order the signer is required to sign in.',
                              }),
                          )
                          .exactOptional(),
                        pin: z
                          .string()
                          .min(4)
                          .max(12)
                          .meta({
                            description:
                              "The 4- to 12-character access code that will secure this signer's signature page.",
                          })
                          .exactOptional(),
                        sms_phone_number: z
                          .string()
                          .meta({
                            description:
                              "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          })
                          .exactOptional(),
                        sms_phone_number_type: z
                          .enum(['authentication', 'delivery'])
                          .meta({
                            description:
                              'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
          })
          .exactOptional(),
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                instructions: z
                  .string()
                  .meta({ description: 'The instructions for uploading the attachment.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of attachment.' }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({ description: 'Determines if the attachment must be uploaded.' })
                  .exactOptional(),
                signer_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  }),
              }),
            ),
          )
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubFormFieldGroupSchema),
          )
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: z
                  .string()
                  .default('AND')
                  .meta({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                triggers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                            }),
                          operator: z
                            .enum(['any', 'is', 'match', 'none', 'not'])
                            .meta({
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            })
                            .exactOptional(),
                          values: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            })
                            .exactOptional(),
                        }),
                      )
                      .length(1),
                  )
                  .meta({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                actions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          field_id: z
                            .string()
                            .meta({
                              description:
                                '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            })
                            .exactOptional(),
                          group_id: z
                            .string()
                            .meta({
                              description:
                                '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            })
                            .exactOptional(),
                          hidden: z
                            .stringbool()
                            .meta({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: z.enum(['change-field-visibility', 'change-group-visibility']),
                        }),
                      )
                      .min(1),
                  )
                  .meta({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  document_index: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    }),
                  api_id: z
                    .string()
                    .meta({
                      description:
                        'An identifier for the field that is unique across all documents in the request.',
                    }),
                  height: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name for the field.' })
                    .exactOptional(),
                  page: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                        }),
                    )
                    .exactOptional(),
                  required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                  signer: z
                    .string()
                    .meta({
                      description:
                        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    }),
                  type: z.string(),
                  width: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  x: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                  y: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                })
                .meta({
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                }),
            ),
          )
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        populate_auto_fill_fields: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signature_request/edit_embedded_with_template/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Edit Embedded Signature Request with Template',
      description:
        'Edits a SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEditEmbeddedWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: {
                  $ref: '#/components/examples/SignatureRequestCreateEmbeddedWithTemplateResponse',
                },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestEditEmbeddedWithTemplateRequestSchema),
    validator(
      'form',
      z.object({
        template_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        ccs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubCCSchema),
          )
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubSignatureRequestTemplateSignerSchema),
          )
          .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        populate_auto_fill_fields: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signature_request/edit_with_template/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Edit Signature Request With Template',
      description:
        'Edits and sends a SignatureRequest based off of the Template(s) specified with the template_ids parameter.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEditWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestSendWithTemplateResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestEditWithTemplateRequestSchema),
    validator(
      'form',
      z
        .object({
          template_ids: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
            }),
          allow_decline: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
            })
            .exactOptional(),
          ccs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SubCCSchema),
            )
            .meta({
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            })
            .exactOptional(),
          client_id: z
            .string()
            .meta({
              description:
                'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
            })
            .exactOptional(),
          custom_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    editor: z
                      .string()
                      .meta({
                        description:
                          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description:
                          "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                      }),
                    required: z
                      .stringbool()
                      .default(false)
                      .meta({
                        description:
                          'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description:
                          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                  }),
              ),
            )
            .meta({
              description:
                'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            })
            .exactOptional(),
          files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .meta({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            })
            .exactOptional(),
          file_urls: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            })
            .exactOptional(),
          is_eid: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
            })
            .exactOptional(),
          message: z
            .string()
            .max(5000)
            .meta({
              description: 'The custom message in the email that will be sent to the signers.',
            })
            .exactOptional(),
          metadata: z
            .record(z.string(), z.any())
            .meta({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            })
            .exactOptional(),
          signers: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SubSignatureRequestTemplateSignerSchema),
            )
            .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
          signing_options: z
            .object({
              default_type: z
                .enum(['draw', 'phone', 'type', 'upload'])
                .meta({ description: 'The default type shown (limited to the listed types)' }),
              draw: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows drawing the signature' })
                .exactOptional(),
              phone: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows using a smartphone to email the signature' })
                .exactOptional(),
              type: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows typing the signature' })
                .exactOptional(),
              upload: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows uploading the signature' })
                .exactOptional(),
              force_advanced_signature_details: z
                .stringbool()
                .default(false)
                .meta({
                  description: 'Turning on advanced signature details for the signature request',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
            })
            .exactOptional(),
          signing_redirect_url: z
            .string()
            .meta({
              description: 'The URL you want signers redirected to after they successfully sign.',
            })
            .exactOptional(),
          subject: z
            .string()
            .max(255)
            .meta({ description: 'The subject in the email that will be sent to the signers.' })
            .exactOptional(),
          test_mode: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
            })
            .exactOptional(),
          title: z
            .string()
            .max(255)
            .meta({ description: 'The title you want to assign to the SignatureRequest.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signature_request/files/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Download Files',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFiles',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/pdf': { schema: resolver(z.file()) },
            'application/zip': { schema: resolver(z.file()) },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator(
      'query',
      z.object({ file_type: z.enum(['pdf', 'zip']).default('pdf').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signature_request/files_as_data_uri/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Download Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFilesAsDataUri',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(FileResponseDataUriSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestFilesResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signature_request/files_as_file_url/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Download Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFilesAsFileUrl',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(FileResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestFilesResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator(
      'query',
      z.object({
        force_download: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signature_request/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Get Signature Request',
      description:
        'Returns the status of the SignatureRequest specified by the `signature_request_id` parameter.',
      operationId: 'signatureRequestGet',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/SignatureRequestGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signature_request/list',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'List Signature Requests',
      description:
        'Returns a list of SignatureRequests that you can access. This includes SignatureRequests you have sent as well as received, but not ones that you have been CCed on.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying signature requests.',
      operationId: 'signatureRequestList',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestListResponseSchema),
              examples: { example: { $ref: '#/components/examples/SignatureRequestListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator(
      'query',
      z.object({
        account_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/release_hold/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Release On-Hold Signature Request',
      description:
        'Releases a held SignatureRequest that was claimed and prepared from an [UnclaimedDraft](/api/reference/tag/Unclaimed-Draft). The owner of the Draft must indicate at Draft creation that the SignatureRequest created from the Draft should be held. Releasing the SignatureRequest will send requests to all signers.',
      operationId: 'signatureRequestReleaseHold',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestReleaseHoldResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/remind/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Send Request Reminder',
      description:
        'Sends an email to the signer reminding them to sign the signature request. You cannot send a reminder within 1 hour of the last reminder that was sent. This includes manual AND automatic reminders.\n\n**NOTE:** This action can **not** be used with embedded signature requests.',
      operationId: 'signatureRequestRemind',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestRemindResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestRemindRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/remove/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Remove Signature Request Access',
      description:
        'Removes your access to a completed signature request. This action is **not reversible**.\n\nThe signature request must be fully executed by all parties (signed or declined to sign). Other parties will continue to maintain access to the completed signature request document(s).\n\nUnlike /signature_request/cancel, this endpoint is synchronous and your access will be immediately removed. Upon successful removal, this endpoint will return a 200 OK response.',
      operationId: 'signatureRequestRemove',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: { 'application/json': {} },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/send',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Send Signature Request',
      description:
        'Creates and sends a new SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.',
      operationId: 'signatureRequestSend',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/SignatureRequestSendResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('json', SignatureRequestSendRequestSchema),
    validator(
      'form',
      z.object({
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z.string().meta({ description: 'The name of the signer.' }),
                email_address: z.email().meta({ description: 'The email address of the signer.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The order the signer is required to sign in.' }),
                  )
                  .exactOptional(),
                pin: z
                  .string()
                  .min(4)
                  .max(12)
                  .meta({
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  })
                  .exactOptional(),
                sms_phone_number: z
                  .string()
                  .meta({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  })
                  .exactOptional(),
                sms_phone_number_type: z
                  .enum(['authentication', 'delivery'])
                  .meta({
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        grouped_signers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                group: z.string().meta({ description: 'The name of the group.' }),
                order: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                      }),
                  )
                  .exactOptional(),
                signers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        name: z.string().meta({ description: 'The name of the signer.' }),
                        email_address: z
                          .email()
                          .meta({ description: 'The email address of the signer.' }),
                        order: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable()
                              .meta({
                                description: 'The order the signer is required to sign in.',
                              }),
                          )
                          .exactOptional(),
                        pin: z
                          .string()
                          .min(4)
                          .max(12)
                          .meta({
                            description:
                              "The 4- to 12-character access code that will secure this signer's signature page.",
                          })
                          .exactOptional(),
                        sms_phone_number: z
                          .string()
                          .meta({
                            description:
                              "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          })
                          .exactOptional(),
                        sms_phone_number_type: z
                          .enum(['authentication', 'delivery'])
                          .meta({
                            description:
                              'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
          })
          .exactOptional(),
        allow_decline: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
          })
          .exactOptional(),
        allow_reassign: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
          })
          .exactOptional(),
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                instructions: z
                  .string()
                  .meta({ description: 'The instructions for uploading the attachment.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of attachment.' }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({ description: 'Determines if the attachment must be uploaded.' })
                  .exactOptional(),
                signer_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  }),
              }),
            ),
          )
          .meta({ description: 'A list describing the attachments' })
          .exactOptional(),
        cc_email_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .meta({ description: 'The email addresses that should be CCed.' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
          })
          .exactOptional(),
        custom_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  editor: z
                    .string()
                    .meta({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                  required: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                }),
            ),
          )
          .meta({
            description:
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          })
          .exactOptional(),
        field_options: SubFieldOptionsSchema.exactOptional(),
        form_field_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubFormFieldGroupSchema),
          )
          .meta({
            description:
              'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          })
          .exactOptional(),
        form_field_rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: z
                  .string()
                  .default('AND')
                  .meta({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                triggers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                            }),
                          operator: z
                            .enum(['any', 'is', 'match', 'none', 'not'])
                            .meta({
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            }),
                          value: z
                            .string()
                            .meta({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            })
                            .exactOptional(),
                          values: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            })
                            .exactOptional(),
                        }),
                      )
                      .length(1),
                  )
                  .meta({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                actions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z.object({
                          field_id: z
                            .string()
                            .meta({
                              description:
                                '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            })
                            .exactOptional(),
                          group_id: z
                            .string()
                            .meta({
                              description:
                                '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            })
                            .exactOptional(),
                          hidden: z
                            .stringbool()
                            .meta({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: z.enum(['change-field-visibility', 'change-group-visibility']),
                        }),
                      )
                      .min(1),
                  )
                  .meta({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
              }),
            ),
          )
          .meta({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          })
          .exactOptional(),
        form_fields_per_document: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  document_index: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    }),
                  api_id: z
                    .string()
                    .meta({
                      description:
                        'An identifier for the field that is unique across all documents in the request.',
                    }),
                  height: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name for the field.' })
                    .exactOptional(),
                  page: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable()
                        .meta({
                          description:
                            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                        }),
                    )
                    .exactOptional(),
                  required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                  signer: z
                    .string()
                    .meta({
                      description:
                        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    }),
                  type: z.string(),
                  width: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Size of the field in pixels.' }),
                  x: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                  y: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Location coordinates of the field in pixels.' }),
                })
                .meta({
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                }),
            ),
          )
          .meta({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          })
          .exactOptional(),
        hide_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
          })
          .exactOptional(),
        is_eid: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          })
          .exactOptional(),
        signing_options: z
          .object({
            default_type: z
              .enum(['draw', 'phone', 'type', 'upload'])
              .meta({ description: 'The default type shown (limited to the listed types)' }),
            draw: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows drawing the signature' })
              .exactOptional(),
            phone: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows using a smartphone to email the signature' })
              .exactOptional(),
            type: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows typing the signature' })
              .exactOptional(),
            upload: z
              .stringbool()
              .default(false)
              .meta({ description: 'Allows uploading the signature' })
              .exactOptional(),
            force_advanced_signature_details: z
              .stringbool()
              .default(false)
              .meta({
                description: 'Turning on advanced signature details for the signature request',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject in the email that will be sent to the signers.' })
          .exactOptional(),
        test_mode: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title you want to assign to the SignatureRequest.' })
          .exactOptional(),
        use_text_tags: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
          })
          .exactOptional(),
        ignore_text_tags_extraction_errors: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
          })
          .exactOptional(),
        expires_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/send_with_template',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Send with Template',
      description:
        'Creates and sends a new SignatureRequest based off of the Template(s) specified with the `template_ids` parameter.',
      operationId: 'signatureRequestSendWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestSendWithTemplateResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('json', SignatureRequestSendWithTemplateRequestSchema),
    validator(
      'form',
      z
        .object({
          template_ids: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
            }),
          allow_decline: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
            })
            .exactOptional(),
          ccs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SubCCSchema),
            )
            .meta({
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            })
            .exactOptional(),
          client_id: z
            .string()
            .meta({
              description:
                'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
            })
            .exactOptional(),
          custom_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    editor: z
                      .string()
                      .meta({
                        description:
                          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description:
                          "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                      }),
                    required: z
                      .stringbool()
                      .default(false)
                      .meta({
                        description:
                          'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                      })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        description:
                          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                  }),
              ),
            )
            .meta({
              description:
                'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
            })
            .exactOptional(),
          files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .meta({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            })
            .exactOptional(),
          file_urls: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            })
            .exactOptional(),
          is_eid: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
            })
            .exactOptional(),
          message: z
            .string()
            .max(5000)
            .meta({
              description: 'The custom message in the email that will be sent to the signers.',
            })
            .exactOptional(),
          metadata: z
            .record(z.string(), z.any())
            .meta({
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            })
            .exactOptional(),
          signers: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SubSignatureRequestTemplateSignerSchema),
            )
            .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
          signing_options: z
            .object({
              default_type: z
                .enum(['draw', 'phone', 'type', 'upload'])
                .meta({ description: 'The default type shown (limited to the listed types)' }),
              draw: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows drawing the signature' })
                .exactOptional(),
              phone: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows using a smartphone to email the signature' })
                .exactOptional(),
              type: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows typing the signature' })
                .exactOptional(),
              upload: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allows uploading the signature' })
                .exactOptional(),
              force_advanced_signature_details: z
                .stringbool()
                .default(false)
                .meta({
                  description: 'Turning on advanced signature details for the signature request',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
            })
            .exactOptional(),
          signing_redirect_url: z
            .string()
            .meta({
              description: 'The URL you want signers redirected to after they successfully sign.',
            })
            .exactOptional(),
          subject: z
            .string()
            .max(255)
            .meta({ description: 'The subject in the email that will be sent to the signers.' })
            .exactOptional(),
          test_mode: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
            })
            .exactOptional(),
          title: z
            .string()
            .max(255)
            .meta({ description: 'The title you want to assign to the SignatureRequest.' })
            .exactOptional(),
          expires_at: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .nullable()
                .meta({
                  description:
                    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signature_request/update/:signature_request_id',
    describeRoute({
      tags: ['Signature Request'],
      summary: 'Update Signature Request',
      description:
        'Updates the email address and/or the name for a given signer on a signature request. You can listen for the `signature_request_email_bounce` event on your app or account to detect bounced emails, and respond with this method.\n\nUpdating the email address of a signer will generate a new `signature_id` value.\n\n**NOTE:** This action cannot be performed on a signature request with an appended signature page.',
      operationId: 'signatureRequestUpdate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(SignatureRequestGetResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/SignatureRequestUpdateResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', SignatureRequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
