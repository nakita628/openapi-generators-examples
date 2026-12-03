import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const importHandler = new Hono()
  .post('/import/exported', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/openapi',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
