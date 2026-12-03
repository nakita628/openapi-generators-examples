import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AssociationDefinitionEggSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectTypeDefinitionPatchSchema,
} from '../components'

export const crmObjectSchemasHandler = new Hono()
  .get(
    '/crm-object-schemas/2026-09/schemas',
    sValidator(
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
  .post('/crm-object-schemas/2026-09/schemas', sValidator('json', ObjectSchemaEggSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/crm-object-schemas/2026-09/schemas/batch/read',
    sValidator('json', ObjectSchemaBatchReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', ObjectTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', AssociationDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations/:associationIdentifier',
    sValidator(
      'param',
      v.object({
        associationIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
