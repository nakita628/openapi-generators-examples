import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TargetArnSchema, TagSchema, PayloadVersionSchema } from '../components'

export const provisioningTemplatesHandler = new Hono()
  .post(
    '/provisioning-templates/:templateName/provisioning-claim',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning-templates',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36)
          .meta({ description: 'The name of the provisioning template.' }),
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          }),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        type: z
          .enum(['FLEET_PROVISIONING', 'JITP'])
          .meta({
            description:
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName/versions',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning-templates/:templateName/versions',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator('query', z.object({ setAsDefault: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provisioning-templates/:templateName',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provisioning-templates/:templateName',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        defaultVersionId: z
          .int()
          .meta({ description: 'The ID of the default provisioning template version.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          })
          .exactOptional(),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        removePreProvisioningHook: z
          .boolean()
          .meta({ description: 'Removes pre-provisioning hook template.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName/versions/:versionId',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provisioning-templates/:templateName/versions/:versionId',
    sValidator(
      'param',
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
