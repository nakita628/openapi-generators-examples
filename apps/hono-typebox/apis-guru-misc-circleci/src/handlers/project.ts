import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BuildParametersSchema, ParallelSchema, RevisionSchema, TagSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('completed'),
            Type.Literal('successful'),
            Type.Literal('failed'),
            Type.Literal('running'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        build_parameters: Type.Optional(BuildParametersSchema),
        parallel: Type.Optional(ParallelSchema),
        revision: Type.Optional(RevisionSchema),
        tag: Type.Optional(TagSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/build-cache',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    tbValidator('json', Type.Union([Type.Literal('deploy-key'), Type.Literal('github-user-key')])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), project: Type.String(), fingerprint: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), project: Type.String(), fingerprint: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), project: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), project: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/ssh-key',
    tbValidator('param', Type.Object({ username: Type.String(), project: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.Literal('application/json') })),
    tbValidator(
      'json',
      Type.Object({
        hostname: Type.Optional(Type.String()),
        private_key: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/tree/:branch',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), project: Type.String(), branch: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        build_parameters: Type.Optional(BuildParametersSchema),
        parallel: Type.Optional(ParallelSchema),
        revision: Type.Optional(RevisionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project: Type.String(),
        build_num: Codec(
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
  .get(
    '/project/:username/:project/:build_num/artifacts',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project: Type.String(),
        build_num: Codec(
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
  .post(
    '/project/:username/:project/:build_num/cancel',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project: Type.String(),
        build_num: Codec(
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
  .post(
    '/project/:username/:project/:build_num/retry',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project: Type.String(),
        build_num: Codec(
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
  .get(
    '/project/:username/:project/:build_num/tests',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String(),
        project: Type.String(),
        build_num: Codec(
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
