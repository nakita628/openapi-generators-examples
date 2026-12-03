import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  SubBulkSignerListSchema,
  SubCCSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleTriggerSchema,
  SubSignatureRequestTemplateSignerSchema,
  BulkSendJobSendResponseSchema,
  ErrorResponseSchema,
  FileResponseSchema,
  FileResponseDataUriSchema,
  SignatureRequestGetResponseSchema,
  SignatureRequestListResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(BulkSendJobSendResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator(
      'json',
      toStandardSchemaV1(SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_ids: Type.Array(Type.String(), {
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          signer_file: Type.Optional(
            Type.String({
              description:
                "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
            }),
          ),
          signer_list: Type.Optional(
            Type.Array(SubBulkSignerListSchema, {
              description:
                '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
            }),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ccs: Type.Optional(
            Type.Array(SubCCSchema, {
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Type.String({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              maxProperties: 10,
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_redirect_url: Type.Optional(
            Type.String({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(BulkSendJobSendResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(SignatureRequestBulkSendWithTemplateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_ids: Type.Array(Type.String(), {
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          signer_file: Type.Optional(
            Type.String({
              description:
                "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
            }),
          ),
          signer_list: Type.Optional(
            Type.Array(SubBulkSignerListSchema, {
              description:
                '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
            }),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ccs: Type.Optional(
            Type.Array(SubCCSchema, {
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Type.Optional(
            Type.String({
              description:
                'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
            }),
          ),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              maxProperties: 10,
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_redirect_url: Type.Optional(
            Type.String({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(SignatureRequestCreateEmbeddedRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'The name of the signer.' }),
                email_address: Type.String({
                  format: 'email',
                  description: 'The email address of the signer.',
                }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                pin: Type.Optional(
                  Type.String({
                    minLength: 4,
                    maxLength: 12,
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  }),
                ),
                sms_phone_number: Type.Optional(
                  Type.String({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  }),
                ),
                sms_phone_number_type: Type.Optional(
                  Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  }),
                ),
              }),
              {
                description:
                  'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          grouped_signers: Type.Optional(
            Type.Array(
              Type.Object({
                group: Type.String({ description: 'The name of the group.' }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                signers: Type.Array(
                  Type.Object({
                    name: Type.String({ description: 'The name of the signer.' }),
                    email_address: Type.String({
                      format: 'email',
                      description: 'The email address of the signer.',
                    }),
                    order: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    pin: Type.Optional(
                      Type.String({
                        minLength: 4,
                        maxLength: 12,
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      }),
                    ),
                    sms_phone_number: Type.Optional(
                      Type.String({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      }),
                    ),
                    sms_phone_number_type: Type.Optional(
                      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  },
                ),
              }),
              {
                description:
                  'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_reassign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                instructions: Type.Optional(
                  Type.String({ description: 'The instructions for uploading the attachment.' }),
                ),
                name: Type.String({ description: 'The name of attachment.' }),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                signer_index: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              }),
              { description: 'A list describing the attachments' },
            ),
          ),
          cc_email_addresses: Type.Optional(
            Type.Array(Type.String({ format: 'email' }), {
              description: 'The email addresses that should be CCed.',
            }),
          ),
          client_id: Type.String({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          field_options: Type.Optional(SubFieldOptionsSchema),
          form_field_groups: Type.Optional(
            Type.Array(SubFormFieldGroupSchema, {
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: Type.Optional(
                  Type.String({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                    default: 'AND',
                  }),
                ),
                triggers: Type.Array(SubFormFieldRuleTriggerSchema, {
                  minItems: 1,
                  maxItems: 1,
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
                actions: Type.Array(
                  Type.Object({
                    field_id: Type.Optional(
                      Type.String({
                        description:
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                      }),
                    ),
                    group_id: Type.Optional(
                      Type.String({
                        description:
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                      }),
                    ),
                    hidden: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    type: Type.Union([
                      Type.Literal('change-field-visibility'),
                      Type.Literal('change-group-visibility'),
                    ]),
                  }),
                  {
                    minItems: 1,
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  },
                ),
              }),
              {
                description:
                  'Conditional Logic rules for fields defined in `form_fields_per_document`.',
              },
            ),
          ),
          form_fields_per_document: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  document_index: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  api_id: Type.String({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                  height: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  name: Type.Optional(Type.String({ description: 'Display name for the field.' })),
                  page: Type.Optional(
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ]),
                  ),
                  required: Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  signer: Type.String({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                  type: Type.String(),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  x: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  y: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                },
                {
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                },
              ),
              {
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              },
            ),
          ),
          hide_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_text_tags_extraction_errors: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          populate_auto_fill_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(SignatureRequestCreateEmbeddedWithTemplateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_ids: Type.Array(Type.String(), {
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ccs: Type.Optional(
            Type.Array(SubCCSchema, {
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Type.String({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
              },
            ),
          ),
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
            description: 'Add Signers to your Templated-based Signature Request.',
          }),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          populate_auto_fill_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/SignatureRequestSendResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestEditRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'The name of the signer.' }),
                email_address: Type.String({
                  format: 'email',
                  description: 'The email address of the signer.',
                }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                pin: Type.Optional(
                  Type.String({
                    minLength: 4,
                    maxLength: 12,
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  }),
                ),
                sms_phone_number: Type.Optional(
                  Type.String({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  }),
                ),
                sms_phone_number_type: Type.Optional(
                  Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  }),
                ),
              }),
              {
                description:
                  'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          grouped_signers: Type.Optional(
            Type.Array(
              Type.Object({
                group: Type.String({ description: 'The name of the group.' }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                signers: Type.Array(
                  Type.Object({
                    name: Type.String({ description: 'The name of the signer.' }),
                    email_address: Type.String({
                      format: 'email',
                      description: 'The email address of the signer.',
                    }),
                    order: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    pin: Type.Optional(
                      Type.String({
                        minLength: 4,
                        maxLength: 12,
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      }),
                    ),
                    sms_phone_number: Type.Optional(
                      Type.String({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      }),
                    ),
                    sms_phone_number_type: Type.Optional(
                      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  },
                ),
              }),
              {
                description:
                  'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_reassign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                instructions: Type.Optional(
                  Type.String({ description: 'The instructions for uploading the attachment.' }),
                ),
                name: Type.String({ description: 'The name of attachment.' }),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                signer_index: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              }),
              { description: 'A list describing the attachments' },
            ),
          ),
          cc_email_addresses: Type.Optional(
            Type.Array(Type.String({ format: 'email' }), {
              description: 'The email addresses that should be CCed.',
            }),
          ),
          client_id: Type.Optional(
            Type.String({
              description:
                'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
            }),
          ),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          field_options: Type.Optional(SubFieldOptionsSchema),
          form_field_groups: Type.Optional(
            Type.Array(SubFormFieldGroupSchema, {
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: Type.Optional(
                  Type.String({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                    default: 'AND',
                  }),
                ),
                triggers: Type.Array(SubFormFieldRuleTriggerSchema, {
                  minItems: 1,
                  maxItems: 1,
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
                actions: Type.Array(
                  Type.Object({
                    field_id: Type.Optional(
                      Type.String({
                        description:
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                      }),
                    ),
                    group_id: Type.Optional(
                      Type.String({
                        description:
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                      }),
                    ),
                    hidden: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    type: Type.Union([
                      Type.Literal('change-field-visibility'),
                      Type.Literal('change-group-visibility'),
                    ]),
                  }),
                  {
                    minItems: 1,
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  },
                ),
              }),
              {
                description:
                  'Conditional Logic rules for fields defined in `form_fields_per_document`.',
              },
            ),
          ),
          form_fields_per_document: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  document_index: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  api_id: Type.String({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                  height: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  name: Type.Optional(Type.String({ description: 'Display name for the field.' })),
                  page: Type.Optional(
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ]),
                  ),
                  required: Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  signer: Type.String({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                  type: Type.String(),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  x: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  y: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                },
                {
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                },
              ),
              {
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              },
            ),
          ),
          hide_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_eid: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          signing_redirect_url: Type.Optional(
            Type.String({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_text_tags_extraction_errors: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestEditEmbeddedRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'The name of the signer.' }),
                email_address: Type.String({
                  format: 'email',
                  description: 'The email address of the signer.',
                }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                pin: Type.Optional(
                  Type.String({
                    minLength: 4,
                    maxLength: 12,
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  }),
                ),
                sms_phone_number: Type.Optional(
                  Type.String({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  }),
                ),
                sms_phone_number_type: Type.Optional(
                  Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  }),
                ),
              }),
              {
                description:
                  'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          grouped_signers: Type.Optional(
            Type.Array(
              Type.Object({
                group: Type.String({ description: 'The name of the group.' }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                signers: Type.Array(
                  Type.Object({
                    name: Type.String({ description: 'The name of the signer.' }),
                    email_address: Type.String({
                      format: 'email',
                      description: 'The email address of the signer.',
                    }),
                    order: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    pin: Type.Optional(
                      Type.String({
                        minLength: 4,
                        maxLength: 12,
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      }),
                    ),
                    sms_phone_number: Type.Optional(
                      Type.String({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      }),
                    ),
                    sms_phone_number_type: Type.Optional(
                      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  },
                ),
              }),
              {
                description:
                  'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_reassign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                instructions: Type.Optional(
                  Type.String({ description: 'The instructions for uploading the attachment.' }),
                ),
                name: Type.String({ description: 'The name of attachment.' }),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                signer_index: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              }),
              { description: 'A list describing the attachments' },
            ),
          ),
          cc_email_addresses: Type.Optional(
            Type.Array(Type.String({ format: 'email' }), {
              description: 'The email addresses that should be CCed.',
            }),
          ),
          client_id: Type.String({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          field_options: Type.Optional(SubFieldOptionsSchema),
          form_field_groups: Type.Optional(
            Type.Array(SubFormFieldGroupSchema, {
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: Type.Optional(
                  Type.String({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                    default: 'AND',
                  }),
                ),
                triggers: Type.Array(SubFormFieldRuleTriggerSchema, {
                  minItems: 1,
                  maxItems: 1,
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
                actions: Type.Array(
                  Type.Object({
                    field_id: Type.Optional(
                      Type.String({
                        description:
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                      }),
                    ),
                    group_id: Type.Optional(
                      Type.String({
                        description:
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                      }),
                    ),
                    hidden: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    type: Type.Union([
                      Type.Literal('change-field-visibility'),
                      Type.Literal('change-group-visibility'),
                    ]),
                  }),
                  {
                    minItems: 1,
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  },
                ),
              }),
              {
                description:
                  'Conditional Logic rules for fields defined in `form_fields_per_document`.',
              },
            ),
          ),
          form_fields_per_document: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  document_index: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  api_id: Type.String({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                  height: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  name: Type.Optional(Type.String({ description: 'Display name for the field.' })),
                  page: Type.Optional(
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ]),
                  ),
                  required: Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  signer: Type.String({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                  type: Type.String(),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  x: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  y: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                },
                {
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                },
              ),
              {
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              },
            ),
          ),
          hide_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_text_tags_extraction_errors: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          populate_auto_fill_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestEditEmbeddedWithTemplateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_ids: Type.Array(Type.String(), {
            description:
              'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
          }),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ccs: Type.Optional(
            Type.Array(SubCCSchema, {
              description:
                'Add CC email recipients. Required when a CC role exists for the Template.',
            }),
          ),
          client_id: Type.String({
            description:
              "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
          }),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
              },
            ),
          ),
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
            description: 'Add Signers to your Templated-based Signature Request.',
          }),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          populate_auto_fill_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestEditWithTemplateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            template_ids: Type.Array(Type.String(), {
              description:
                'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
            }),
            allow_decline: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ccs: Type.Optional(
              Type.Array(SubCCSchema, {
                description:
                  'Add CC email recipients. Required when a CC role exists for the Template.',
              }),
            ),
            client_id: Type.Optional(
              Type.String({
                description:
                  'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
              }),
            ),
            custom_fields: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    editor: Type.Optional(
                      Type.String({
                        description:
                          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      }),
                    ),
                    name: Type.String({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                    required: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    value: Type.Optional(
                      Type.String({
                        description:
                          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      }),
                    ),
                  },
                  {
                    description:
                      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                  },
                ),
                {
                  description:
                    'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
                },
              ),
            ),
            files: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
              }),
            ),
            file_urls: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
              }),
            ),
            is_eid: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            message: Type.Optional(
              Type.String({
                maxLength: 5000,
                description: 'The custom message in the email that will be sent to the signers.',
              }),
            ),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), {
                description:
                  "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              }),
            ),
            signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
              description: 'Add Signers to your Templated-based Signature Request.',
            }),
            signing_options: Type.Optional(
              Type.Object(
                {
                  default_type: Type.Union(
                    [
                      Type.Literal('draw'),
                      Type.Literal('phone'),
                      Type.Literal('type'),
                      Type.Literal('upload'),
                    ],
                    { description: 'The default type shown (limited to the listed types)' },
                  ),
                  draw: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  phone: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  type: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  upload: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  force_advanced_signature_details: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                },
                {
                  description:
                    'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
                },
              ),
            ),
            signing_redirect_url: Type.Optional(
              Type.String({
                description: 'The URL you want signers redirected to after they successfully sign.',
              }),
            ),
            subject: Type.Optional(
              Type.String({
                maxLength: 255,
                description: 'The subject in the email that will be sent to the signers.',
              }),
            ),
            test_mode: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            title: Type.Optional(
              Type.String({
                maxLength: 255,
                description: 'The title you want to assign to the SignatureRequest.',
              }),
            ),
          },
          { description: '' },
        ),
      ),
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
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_type: Type.Optional(
            Type.Union([Type.Literal('pdf'), Type.Literal('zip')], { default: 'pdf' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(FileResponseDataUriSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(FileResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force_download: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/SignatureRequestGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestListResponseSchema)),
              examples: { example: { $ref: '#/components/examples/SignatureRequestListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestRemindRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/SignatureRequestSendResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(SignatureRequestSendRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          files: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          signers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'The name of the signer.' }),
                email_address: Type.String({
                  format: 'email',
                  description: 'The email address of the signer.',
                }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                pin: Type.Optional(
                  Type.String({
                    minLength: 4,
                    maxLength: 12,
                    description:
                      "The 4- to 12-character access code that will secure this signer's signature page.",
                  }),
                ),
                sms_phone_number: Type.Optional(
                  Type.String({
                    description:
                      "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  }),
                ),
                sms_phone_number_type: Type.Optional(
                  Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                    description:
                      'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  }),
                ),
              }),
              {
                description:
                  'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          grouped_signers: Type.Optional(
            Type.Array(
              Type.Object({
                group: Type.String({ description: 'The name of the group.' }),
                order: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                signers: Type.Array(
                  Type.Object({
                    name: Type.String({ description: 'The name of the signer.' }),
                    email_address: Type.String({
                      format: 'email',
                      description: 'The email address of the signer.',
                    }),
                    order: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    pin: Type.Optional(
                      Type.String({
                        minLength: 4,
                        maxLength: 12,
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      }),
                    ),
                    sms_phone_number: Type.Optional(
                      Type.String({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      }),
                    ),
                    sms_phone_number_type: Type.Optional(
                      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                  },
                ),
              }),
              {
                description:
                  'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
              },
            ),
          ),
          allow_decline: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_reassign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                instructions: Type.Optional(
                  Type.String({ description: 'The instructions for uploading the attachment.' }),
                ),
                name: Type.String({ description: 'The name of attachment.' }),
                required: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                signer_index: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              }),
              { description: 'A list describing the attachments' },
            ),
          ),
          cc_email_addresses: Type.Optional(
            Type.Array(Type.String({ format: 'email' }), {
              description: 'The email addresses that should be CCed.',
            }),
          ),
          client_id: Type.Optional(
            Type.String({
              description:
                'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
            }),
          ),
          custom_fields: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  editor: Type.Optional(
                    Type.String({
                      description:
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    }),
                  ),
                  name: Type.String({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                  required: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  value: Type.Optional(
                    Type.String({
                      description:
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    }),
                  ),
                },
                {
                  description:
                    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                },
              ),
              {
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              },
            ),
          ),
          field_options: Type.Optional(SubFieldOptionsSchema),
          form_field_groups: Type.Optional(
            Type.Array(SubFormFieldGroupSchema, {
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'Must be unique across all defined rules.' }),
                trigger_operator: Type.Optional(
                  Type.String({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                    default: 'AND',
                  }),
                ),
                triggers: Type.Array(SubFormFieldRuleTriggerSchema, {
                  minItems: 1,
                  maxItems: 1,
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
                actions: Type.Array(
                  Type.Object({
                    field_id: Type.Optional(
                      Type.String({
                        description:
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                      }),
                    ),
                    group_id: Type.Optional(
                      Type.String({
                        description:
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                      }),
                    ),
                    hidden: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    type: Type.Union([
                      Type.Literal('change-field-visibility'),
                      Type.Literal('change-group-visibility'),
                    ]),
                  }),
                  {
                    minItems: 1,
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  },
                ),
              }),
              {
                description:
                  'Conditional Logic rules for fields defined in `form_fields_per_document`.',
              },
            ),
          ),
          form_fields_per_document: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  document_index: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  api_id: Type.String({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                  height: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  name: Type.Optional(Type.String({ description: 'Display name for the field.' })),
                  page: Type.Optional(
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Null(),
                    ]),
                  ),
                  required: Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  signer: Type.String({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                  type: Type.String(),
                  width: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  x: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  y: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                },
                {
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                },
              ),
              {
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              },
            ),
          ),
          hide_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_eid: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          message: Type.Optional(
            Type.String({
              maxLength: 5000,
              description: 'The custom message in the email that will be sent to the signers.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description:
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
            }),
          ),
          signing_options: Type.Optional(
            Type.Object(
              {
                default_type: Type.Union(
                  [
                    Type.Literal('draw'),
                    Type.Literal('phone'),
                    Type.Literal('type'),
                    Type.Literal('upload'),
                  ],
                  { description: 'The default type shown (limited to the listed types)' },
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                phone: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                type: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                upload: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                force_advanced_signature_details: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
              },
            ),
          ),
          signing_redirect_url: Type.Optional(
            Type.String({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The subject in the email that will be sent to the signers.',
            }),
          ),
          test_mode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          title: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_text_tags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_text_tags_extraction_errors: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expires_at: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(SignatureRequestSendWithTemplateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            template_ids: Type.Array(Type.String(), {
              description:
                'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
            }),
            allow_decline: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            ccs: Type.Optional(
              Type.Array(SubCCSchema, {
                description:
                  'Add CC email recipients. Required when a CC role exists for the Template.',
              }),
            ),
            client_id: Type.Optional(
              Type.String({
                description:
                  'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
              }),
            ),
            custom_fields: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    editor: Type.Optional(
                      Type.String({
                        description:
                          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      }),
                    ),
                    name: Type.String({
                      description:
                        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    }),
                    required: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    value: Type.Optional(
                      Type.String({
                        description:
                          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      }),
                    ),
                  },
                  {
                    description:
                      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                  },
                ),
                {
                  description:
                    'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
                },
              ),
            ),
            files: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
              }),
            ),
            file_urls: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
              }),
            ),
            is_eid: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            message: Type.Optional(
              Type.String({
                maxLength: 5000,
                description: 'The custom message in the email that will be sent to the signers.',
              }),
            ),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), {
                description:
                  "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              }),
            ),
            signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
              description: 'Add Signers to your Templated-based Signature Request.',
            }),
            signing_options: Type.Optional(
              Type.Object(
                {
                  default_type: Type.Union(
                    [
                      Type.Literal('draw'),
                      Type.Literal('phone'),
                      Type.Literal('type'),
                      Type.Literal('upload'),
                    ],
                    { description: 'The default type shown (limited to the listed types)' },
                  ),
                  draw: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  phone: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  type: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  upload: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  force_advanced_signature_details: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                },
                {
                  description:
                    'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
                },
              ),
            ),
            signing_redirect_url: Type.Optional(
              Type.String({
                description: 'The URL you want signers redirected to after they successfully sign.',
              }),
            ),
            subject: Type.Optional(
              Type.String({
                maxLength: 255,
                description: 'The subject in the email that will be sent to the signers.',
              }),
            ),
            test_mode: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            title: Type.Optional(
              Type.String({
                maxLength: 255,
                description: 'The title you want to assign to the SignatureRequest.',
              }),
            ),
            expires_at: Type.Optional(
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ]),
            ),
          },
          { description: '' },
        ),
      ),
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
              schema: resolver(toStandardSchemaV1(SignatureRequestGetResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ signature_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignatureRequestUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
