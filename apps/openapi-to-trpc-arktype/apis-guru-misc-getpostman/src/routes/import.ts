import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportExported: t.procedure
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportOpenapi: t.procedure
    .input(
      type({
        'input?': type({
          'info?': type({
            'license?': type({ 'name?': 'string' }),
            'title?': 'string',
            'version?': 'string',
          }),
          'openapi?': 'string',
          'paths?': type({
            '/pets?': type({
              'get?': type({
                'operationId?': 'string',
                'parameters?': type(
                  type({
                    'description?': 'string',
                    'in?': 'string',
                    'name?': 'string',
                    'required?': 'boolean',
                    'schema?': type({ 'format?': 'string', 'type?': 'string' }),
                  }),
                ).array(),
                'responses?': type({
                  'default?': type({
                    'content?': type({
                      'application/json?': type({
                        'schema?': type({
                          'properties?': type({
                            'code?': type({ 'format?': 'string', 'type?': 'string' }),
                            'message?': type({ 'type?': 'string' }),
                          }),
                          'required?': 'string[]',
                        }),
                      }),
                    }),
                    'description?': 'string',
                  }),
                }),
                'summary?': 'string',
              }),
            }),
          }),
          'servers?': type(type({ 'url?': 'string' })).array(),
        }),
        'type?': 'string',
      }),
    )
    .output(
      type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
