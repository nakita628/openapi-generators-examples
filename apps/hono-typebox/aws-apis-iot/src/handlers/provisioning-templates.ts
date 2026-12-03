import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TargetArnSchema, TagSchema, PayloadVersionSchema } from '../components'

export const provisioningTemplatesHandler = new Hono()
  .post(
    '/provisioning-templates/:templateName/provisioning-claim',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning-templates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        templateName: Type.String({
          pattern: '^[0-9A-Za-z_-]+$',
          minLength: 1,
          maxLength: 36,
          description: 'The name of the provisioning template.',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '[^\\p{C}]*',
            minLength: 0,
            maxLength: 500,
            description: 'The description of the provisioning template.',
          }),
        ),
        templateBody: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 10240,
          description: 'The JSON formatted contents of the provisioning template.',
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'True to enable the provisioning template, otherwise false.',
          }),
        ),
        provisioningRoleArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        }),
        preProvisioningHook: Type.Optional(
          Type.Object(
            {
              payloadVersion: Type.Optional(
                Type.Intersect([
                  PayloadVersionSchema,
                  Type.Any({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
                ]),
              ),
              targetArn: Type.Optional(
                Type.Intersect([
                  TargetArnSchema,
                  Type.Any({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('FLEET_PROVISIONING'), Type.Literal('JITP')], {
            description:
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName/versions',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning-templates/:templateName/versions',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        setAsDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        templateBody: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 10240,
          description: 'The JSON formatted contents of the provisioning template.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provisioning-templates/:templateName',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provisioning-templates/:templateName',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '[^\\p{C}]*',
            minLength: 0,
            maxLength: 500,
            description: 'The description of the provisioning template.',
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'True to enable the provisioning template, otherwise false.',
          }),
        ),
        defaultVersionId: Type.Optional(
          Type.Integer({ description: 'The ID of the default provisioning template version.' }),
        ),
        provisioningRoleArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          }),
        ),
        preProvisioningHook: Type.Optional(
          Type.Object(
            {
              payloadVersion: Type.Optional(
                Type.Intersect([
                  PayloadVersionSchema,
                  Type.Any({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
                ]),
              ),
              targetArn: Type.Optional(
                Type.Intersect([
                  TargetArnSchema,
                  Type.Any({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
            },
          ),
        ),
        removePreProvisioningHook: Type.Optional(
          Type.Boolean({ description: 'Removes pre-provisioning hook template.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provisioning-templates/:templateName/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
        versionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provisioning-templates/:templateName/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        templateName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
        versionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
