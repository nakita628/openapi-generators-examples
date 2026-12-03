import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApproveAssociationRequestSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

export const scaAssociationsHandler = new Hono()
  .get(
    '/scaAssociations',
    tbValidator(
      'query',
      Type.Object({
        entityType: ScaEntityTypeSchema,
        entityId: Type.String({ minLength: 1, maxLength: 100 }),
        pageSize: Codec(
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
            (value) => Number(value) <= 10,
            () => 'must be <= 10',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pageNumber: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaAssociations',
    tbValidator(
      'header',
      Type.Object({ 'www-authenticate': Type.String({ minLength: 1, maxLength: 20000 }) }),
    ),
    tbValidator('json', RemoveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaAssociations',
    tbValidator(
      'header',
      Type.Object({ 'www-authenticate': Type.String({ minLength: 1, maxLength: 20000 }) }),
    ),
    tbValidator('json', ApproveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
