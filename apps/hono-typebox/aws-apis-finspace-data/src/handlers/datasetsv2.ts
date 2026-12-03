import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  OwnerNameSchema,
  PhoneNumberSchema,
  EmailSchema,
  PermissionGroupIdSchema,
  ResourcePermissionsListSchema,
  SchemaDefinitionSchema,
} from '../components'

export const datasetsv2Handler = new Hono()
  .get(
    '/datasetsv2',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/datasetsv2',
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
        datasetTitle: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 255,
          description: 'Title for a given Dataset',
        }),
        kind: Type.Union([Type.Literal('TABULAR'), Type.Literal('NON_TABULAR')], {
          description: 'Dataset Kind',
        }),
        datasetDescription: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            maxLength: 1000,
            description: 'Description of a dataset',
          }),
        ),
        ownerInfo: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.Intersect([
                  OwnerNameSchema,
                  Type.Any({ description: 'The name of the Dataset owner.' }),
                ]),
              ),
              phoneNumber: Type.Optional(
                Type.Intersect([
                  PhoneNumberSchema,
                  Type.Any({ description: 'Phone number for the Dataset owner.' }),
                ]),
              ),
              email: Type.Optional(
                Type.Intersect([
                  EmailSchema,
                  Type.Any({ description: 'Email address for the Dataset owner.' }),
                ]),
              ),
            },
            { description: 'A structure for Dataset owner info.' },
          ),
        ),
        permissionGroupParams: Type.Object(
          {
            permissionGroupId: Type.Optional(
              Type.Intersect([
                PermissionGroupIdSchema,
                Type.Any({
                  description: 'The unique identifier for the <code>PermissionGroup</code>.',
                }),
              ]),
            ),
            datasetPermissions: Type.Optional(
              Type.Intersect([
                ResourcePermissionsListSchema,
                Type.Any({ description: 'List of resource permissions.' }),
              ]),
            ),
          },
          {
            description:
              '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
          },
        ),
        alias: Type.Optional(
          Type.String({
            pattern: '^alias\\/\\S+',
            minLength: 1,
            maxLength: 255,
            description: 'The unique resource identifier for a Dataset.',
          }),
        ),
        schemaDefinition: Type.Optional(
          Type.Object(
            {
              tabularSchemaConfig: Type.Optional(
                Type.Intersect([
                  SchemaDefinitionSchema,
                  Type.Any({ description: 'The configuration for a schema on a tabular Dataset.' }),
                ]),
              ),
            },
            { description: 'A union of schema types.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasetsv2/:datasetId',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          pattern: '[\\s\\S]*\\S[\\s\\S]*',
          minLength: 1,
          maxLength: 255,
          description: '1 - 255 character String',
        }),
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
  .put(
    '/datasetsv2/:datasetId',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
        datasetTitle: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 255,
          description: 'Title for a given Dataset',
        }),
        kind: Type.Union([Type.Literal('TABULAR'), Type.Literal('NON_TABULAR')], {
          description: 'Dataset Kind',
        }),
        datasetDescription: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            maxLength: 1000,
            description: 'Description of a dataset',
          }),
        ),
        alias: Type.Optional(
          Type.String({
            pattern: '^alias\\/\\S+',
            minLength: 1,
            maxLength: 255,
            description: 'The unique resource identifier for a Dataset.',
          }),
        ),
        schemaDefinition: Type.Optional(
          Type.Object(
            {
              tabularSchemaConfig: Type.Optional(
                Type.Intersect([
                  SchemaDefinitionSchema,
                  Type.Any({ description: 'The configuration for a schema on a tabular Dataset.' }),
                ]),
              ),
            },
            { description: 'A union of schema types.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasetsv2/:datasetId',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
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
