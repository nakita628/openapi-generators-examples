import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasetsv2',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        datasetTitle: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Title for a given Dataset'),
        ),
        kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
        datasetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
            v.description('Description of a dataset'),
          ),
        ),
        ownerInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  OwnerNameSchema,
                  v.pipe(v.any(), v.description('The name of the Dataset owner.')),
                ]),
                phoneNumber: v.intersect([
                  PhoneNumberSchema,
                  v.pipe(v.any(), v.description('Phone number for the Dataset owner.')),
                ]),
                email: v.intersect([
                  EmailSchema,
                  v.pipe(v.any(), v.description('Email address for the Dataset owner.')),
                ]),
              }),
            ),
            v.description('A structure for Dataset owner info.'),
          ),
        ),
        permissionGroupParams: v.pipe(
          v.partial(
            v.object({
              permissionGroupId: v.intersect([
                PermissionGroupIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The unique identifier for the <code>PermissionGroup</code>.'),
                ),
              ]),
              datasetPermissions: v.intersect([
                ResourcePermissionsListSchema,
                v.pipe(v.any(), v.description('List of resource permissions.')),
              ]),
            }),
          ),
          v.description(
            '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The unique resource identifier for a Dataset.'),
          ),
        ),
        schemaDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                tabularSchemaConfig: v.intersect([
                  SchemaDefinitionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for a schema on a tabular Dataset.'),
                  ),
                ]),
              }),
            ),
            v.description('A union of schema types.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('1 - 255 character String'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        datasetTitle: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Title for a given Dataset'),
        ),
        kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
        datasetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
            v.description('Description of a dataset'),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The unique resource identifier for a Dataset.'),
          ),
        ),
        schemaDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                tabularSchemaConfig: v.intersect([
                  SchemaDefinitionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for a schema on a tabular Dataset.'),
                  ),
                ]),
              }),
            ),
            v.description('A union of schema types.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
