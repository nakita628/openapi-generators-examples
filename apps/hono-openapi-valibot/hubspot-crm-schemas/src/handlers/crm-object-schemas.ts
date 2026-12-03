import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssociationDefinitionSchema,
  AssociationDefinitionEggSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  ObjectSchemaSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectTypeDefinitionSchema,
  ObjectTypeDefinitionPatchSchema,
  ErrorResponse,
} from '../components'

export const crmObjectSchemasHandler = new Hono()
  .get(
    '/crm-object-schemas/2026-09/schemas',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve all custom object schemas.',
      description:
        'Retrieve all custom object schemas, with options to include property definitions, association definitions, and audit metadata.',
      operationId: 'get-/crm-object-schemas/2026-09/schemas_getAll',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseObjectSchemaNoPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
      ],
    }),
    validator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        includeAssociationDefinitions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
        includeAuditMetadata: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
        includePropertyDefinitions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm-object-schemas/2026-09/schemas',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a new custom object schema.',
      description: 'Create a new custom object schema by defining its properties and associations.',
      operationId: 'post-/crm-object-schemas/2026-09/schemas_create',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: { 'application/json': { schema: resolver(ObjectSchemaSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    }),
    validator('json', ObjectSchemaEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve multiple custom object schemas in a batch request.',
      description:
        'Retrieve details of multiple custom object schemas by providing a batch request with specified inputs. This operation allows you to fetch schema information, including properties and associations, for multiple custom objects in a single API call.',
      operationId:
        'post-/crm-object-schemas/2026-09/schemas/batch/read_/crm-object-schemas/v3/schemas/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseObjectSchemaNoPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['oauth'] },
      ],
    }),
    validator('json', ObjectSchemaBatchReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve the schema of a specified custom object.',
      description:
        'Retrieve details of a custom object schema, including its properties and associations, using the object type ID or fully qualified name.',
      operationId: 'get-/crm-object-schemas/2026-09/schemas/{objectType}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ObjectSchemaSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['oauth'] },
      ],
    }),
    validator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        includeAssociationDefinitions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
        includeAuditMetadata: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
        includePropertyDefinitions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete the schema of a specified custom object.',
      description:
        'Remove a custom object schema from the account using its object type ID or fully qualified name.',
      operationId: 'delete-/crm-object-schemas/2026-09/schemas/{objectType}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    }),
    validator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update the schema of a specified custom object.',
      description:
        'Update attributes of a custom object schema, such as properties and labels, using the object type ID or fully qualified name.',
      operationId: 'patch-/crm-object-schemas/2026-09/schemas/{objectType}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(ObjectTypeDefinitionSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    }),
    validator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', ObjectTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create an association for a specified object type.',
      description:
        'Create a new association between the specified object type and another object type. This operation requires the definition of the association attributes, such as the primary and target object type IDs.',
      operationId:
        'post-/crm-object-schemas/2026-09/schemas/{objectType}/associations_createAssociation',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': { schema: resolver(AssociationDefinitionSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    }),
    validator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', AssociationDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations/:associationIdentifier',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete an existing association for a specified object type.',
      description:
        'Remove an association between two object types identified by the association identifier and object type. This operation is irreversible and will permanently delete the specified association.',
      operationId:
        'delete-/crm-object-schemas/2026-09/schemas/{objectType}/associations/{associationIdentifier}_archiveAssociation',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    }),
    validator(
      'param',
      v.object({
        associationIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
