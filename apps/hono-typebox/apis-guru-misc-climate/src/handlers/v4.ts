import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BoundariesQuerySchema,
  BoundaryUploadSchema,
  ExportSchema,
  UploadSchema,
  UploadStatusQuerySchema,
} from '../components'

export const v4Handler = new Hono()
  .post('/v4/boundaries', tbValidator('json', BoundaryUploadSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/boundaries/query', tbValidator('json', BoundariesQuerySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/boundaries/:boundaryId',
    tbValidator('param', Type.Object({ boundaryId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/exports', tbValidator('json', ExportSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/exports/:exportId/contents',
    tbValidator('param', Type.Object({ exportId: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ accept: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/exports/:exportId/status',
    tbValidator('param', Type.Object({ exportId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId',
    tbValidator(
      'param',
      Type.Object({
        farmOrganizationType: Type.Literal('farm'),
        farmOrganizationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields',
    tbValidator('query', Type.Object({ fieldName: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/all',
    tbValidator('query', Type.Object({ fieldName: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied',
    tbValidator(
      'query',
      Type.Object({
        resourceOwnerId: Type.Optional(Type.String({ format: 'uuid' })),
        occurredAfter: Type.Optional(Type.String({ format: 'date-time' })),
        occurredBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String(),
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied/:activityId/contents',
    tbValidator('param', Type.Object({ activityId: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ accept: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested',
    tbValidator(
      'query',
      Type.Object({
        resourceOwnerId: Type.Optional(Type.String({ format: 'uuid' })),
        occurredAfter: Type.Optional(Type.String({ format: 'date-time' })),
        occurredBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String(),
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested/:activityId/contents',
    tbValidator('param', Type.Object({ activityId: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ accept: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted',
    tbValidator(
      'query',
      Type.Object({
        resourceOwnerId: Type.Optional(Type.String({ format: 'uuid' })),
        occurredAfter: Type.Optional(Type.String({ format: 'date-time' })),
        occurredBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String(),
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted/:activityId/contents',
    tbValidator('param', Type.Object({ activityId: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ accept: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations',
    tbValidator(
      'query',
      Type.Object({
        occurredAfter: Type.Optional(Type.String({ format: 'date-time' })),
        occurredBefore: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId',
    tbValidator('param', Type.Object({ scoutingObservationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    tbValidator('param', Type.Object({ scoutingObservationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-next-token': Type.Optional(Type.String()),
        'x-limit': Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    tbValidator(
      'param',
      Type.Object({
        scoutingObservationId: Type.String({ format: 'uuid' }),
        attachmentId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/operations/all',
    tbValidator('query', Type.Object({ resourceOwnerId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/resourceOwners/:resourceOwnerId',
    tbValidator('param', Type.Object({ resourceOwnerId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads',
    tbValidator('header', Type.Object({ 'x-recipient-email': Type.Optional(Type.String()) })),
    tbValidator('json', UploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/uploads/status/query', tbValidator('json', UploadStatusQuerySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v4/uploads/:uploadId',
    tbValidator('param', Type.Object({ uploadId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'content-range': Type.String(), 'content-type': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/uploads/:uploadId/status',
    tbValidator('param', Type.Object({ uploadId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
