import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const appsHandler = new Hono()
  .get(
    '/apps',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        userId: Type.Optional(Type.String()),
        isOwner: Type.Optional(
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
  .post(
    '/apps',
    tbValidator(
      'query',
      Type.Object({
        developerId: Type.String(),
        name: Type.String(),
        type: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
        attributes: Type.Optional(Type.String()),
        restrict: Type.Optional(Type.String()),
        allow: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/bySafeName/:safeName',
    tbValidator('param', Type.Object({ safeName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        trackViews: Type.Optional(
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
  .get(
    '/apps/textSearch',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        text: Type.String(),
        fields: Type.String(),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        userId: Type.Optional(Type.String()),
        isOwned: Type.Optional(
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
  .get(
    '/apps/versions',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        developerId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        trackViews: Type.Optional(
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
    '/apps/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ developerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/live',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ developerId: Type.String(), version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/publish',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        developerId: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        autoApprove: Type.Optional(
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
  .get(
    '/apps/:appId/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String(),
        version: Codec(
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
    tbValidator('query', Type.Object({ developerId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version',
    tbValidator('param', Type.Object({ appId: Type.String(), version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        developerId: Type.String(),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
        attributes: Type.Optional(Type.String()),
        restrict: Type.Optional(Type.String()),
        allow: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
        approvalRequired: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/versions/:version',
    tbValidator('param', Type.Object({ appId: Type.String(), version: Type.String() })),
    tbValidator('query', Type.Object({ developerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:appId/versions/:version',
    tbValidator('param', Type.Object({ appId: Type.String(), version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        developerId: Type.String(),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
        attributes: Type.Optional(Type.String()),
        restrict: Type.Optional(Type.String()),
        allow: Type.Optional(Type.String()),
        access: Type.Optional(Type.String()),
        approvalRequired: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version/status',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String(),
        version: Codec(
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
      'query',
      Type.Object({
        developerId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('inReview'),
            Type.Literal('approved'),
            Type.Literal('suspended'),
            Type.Literal('rejected'),
          ]),
        ),
        modifiedBy: Type.Optional(
          Type.Union([Type.Literal('developer'), Type.Literal('administrator')], {
            default: 'administrator',
          }),
        ),
        reason: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
