import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  NonBlankStringSchema,
  ObjectSchema,
  TagValueSchema,
  FolderListSchema,
  FieldsMapSchema,
} from '../components'

export const dataIntegrationsHandler = new Hono()
  .get(
    '/dataIntegrations',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dataIntegrations',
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
        Name: Type.String({
          pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the DataIntegration.',
        }),
        Description: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 1,
            maxLength: 1000,
            description: 'A description of the DataIntegration.',
          }),
        ),
        KmsKey: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 255,
          description: 'The KMS key for the DataIntegration.',
        }),
        SourceURI: Type.String({
          pattern:
            '^(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)',
          minLength: 1,
          maxLength: 1000,
          description: 'The URI of the data source.',
        }),
        ScheduleConfig: Type.Object(
          {
            FirstExecutionFrom: Type.Optional(
              Type.Intersect([
                NonBlankStringSchema,
                Type.Any({
                  description:
                    'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                }),
              ]),
            ),
            Object: Type.Optional(
              Type.Intersect([
                ObjectSchema,
                Type.Any({ description: 'The name of the object to pull from the data source.' }),
              ]),
            ),
            ScheduleExpression: Type.Optional(
              Type.Intersect([
                NonBlankStringSchema,
                Type.Any({ description: 'How often the data should be pulled from data source.' }),
              ]),
            ),
          },
          {
            description: 'The name of the data and how often it should be pulled from the source.',
          },
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 1,
            maxLength: 2048,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
        FileConfiguration: Type.Optional(
          Type.Object(
            {
              Folders: Type.Optional(
                Type.Intersect([
                  FolderListSchema,
                  Type.Any({
                    description:
                      'Identifiers for the source folders to pull all files from recursively.',
                  }),
                ]),
              ),
              Filters: Type.Optional(
                Type.Intersect([
                  FieldsMapSchema,
                  Type.Any({
                    description: 'Restrictions for what files should be pulled from the source.',
                  }),
                ]),
              ),
            },
            { description: 'The configuration for what files should be pulled from the source.' },
          ),
        ),
        ObjectConfiguration: Type.Optional(
          Type.Record(Type.String(), FieldsMapSchema, {
            description: 'The configuration for what data should be pulled from the source.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataIntegrations/:Identifier',
    tbValidator(
      'param',
      Type.Object({
        Identifier: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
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
    '/dataIntegrations/:Identifier',
    tbValidator(
      'param',
      Type.Object({
        Identifier: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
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
    '/dataIntegrations/:Identifier',
    tbValidator(
      'param',
      Type.Object({
        Identifier: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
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
        Name: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
            minLength: 1,
            maxLength: 255,
            description: 'The name of the DataIntegration.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 1,
            maxLength: 1000,
            description: 'A description of the DataIntegration.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataIntegrations/:Identifier/associations',
    tbValidator(
      'param',
      Type.Object({
        Identifier: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    (c) => { throw new Error('Not implemented') },
  )
