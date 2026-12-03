import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
  BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
  BatchInputPublicAssociationSpecSchema,
  PublicAssociationDefinitionCreateRequestSchema,
  PublicAssociationDefinitionUpdateRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get('/crm/associations/2026-09/definitions/configurations/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicAssociationDefinitionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    tbValidator(
      'param',
      Type.Object({
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicAssociationDefinitionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    tbValidator(
      'param',
      Type.Object({
        associationTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        fromObjectType: Type.String({ examples: [null] }),
        toObjectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
