import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateCampaignDTOSchema,
  UpdateCampaignDTOSchema,
  CreateKnowledgeBaseV2DTOSchema,
  AttachKnowledgeBaseV2FileDTOSchema,
  UpdateKnowledgeBaseV2DTOSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/campaign',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('scheduled'),
            Type.Literal('in-progress'),
            Type.Literal('ended'),
            Type.Literal('cancelled'),
            Type.Literal('archived'),
          ]),
        ),
        includeCounters: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/campaign', tbValidator('json', CreateCampaignDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/campaign/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        includeCounters: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/campaign/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/campaign/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateCampaignDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/campaign/:id/contacts',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contact.pending'),
              Type.Literal('contact.dispatched'),
              Type.Literal('contact.completed'),
              Type.Literal('contact.failed'),
              Type.Literal('contact.skipped'),
              Type.Literal('contact.predial-failed'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortBy: Type.Optional(Type.Union([Type.Literal('position'), Type.Literal('status')])),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/v2/phone-number',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String({ maxLength: 100 })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/knowledge-base',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/knowledge-base', tbValidator('json', CreateKnowledgeBaseV2DTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/knowledge-base/:id/file',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base/:id/file',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AttachKnowledgeBaseV2FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/knowledge-base/:id/file/:fileId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), fileId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base/:id/file/:fileId/retry',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), fileId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/knowledge-base/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/knowledge-base/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/knowledge-base/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateKnowledgeBaseV2DTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
