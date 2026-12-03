import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const issueHandler = new Hono()
  .get(
    '/issue',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('added'), Type.Literal('modified')], { default: 'added' }),
        ),
        filter: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('open'), Type.Literal('resolved')], {
            default: 'open',
          }),
        ),
        requestedBy: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue',
    tbValidator(
      'json',
      Type.Object({
        issueType: Type.Optional(Type.Number()),
        message: Type.Optional(Type.String()),
        mediaId: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/issue/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/issue/:issueId',
    tbValidator(
      'param',
      Type.Object({
        issueId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue/:issueId',
    tbValidator('param', Type.Object({ issueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/comment',
    tbValidator(
      'param',
      Type.Object({
        issueId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ message: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    tbValidator(
      'param',
      Type.Object({
        issueId: Type.String({ examples: ['1'] }),
        status: Type.Union([Type.Literal('open'), Type.Literal('resolved')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
