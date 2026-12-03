import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FaxLineAddUserRequestSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineRemoveUserRequestSchema,
} from '../components'

export const faxLineHandler = new Hono()
  .put('/fax_line/add_user', tbValidator('json', FaxLineAddUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/area_codes',
    tbValidator(
      'query',
      Type.Object({
        country: Type.Union([Type.Literal('CA'), Type.Literal('US'), Type.Literal('UK')], {
          examples: ['US'],
        }),
        state: Type.Optional(
          Type.Union([
            Type.Literal('AK'),
            Type.Literal('AL'),
            Type.Literal('AR'),
            Type.Literal('AZ'),
            Type.Literal('CA'),
            Type.Literal('CO'),
            Type.Literal('CT'),
            Type.Literal('DC'),
            Type.Literal('DE'),
            Type.Literal('FL'),
            Type.Literal('GA'),
            Type.Literal('HI'),
            Type.Literal('IA'),
            Type.Literal('ID'),
            Type.Literal('IL'),
            Type.Literal('IN'),
            Type.Literal('KS'),
            Type.Literal('KY'),
            Type.Literal('LA'),
            Type.Literal('MA'),
            Type.Literal('MD'),
            Type.Literal('ME'),
            Type.Literal('MI'),
            Type.Literal('MN'),
            Type.Literal('MO'),
            Type.Literal('MS'),
            Type.Literal('MT'),
            Type.Literal('NC'),
            Type.Literal('ND'),
            Type.Literal('NE'),
            Type.Literal('NH'),
            Type.Literal('NJ'),
            Type.Literal('NM'),
            Type.Literal('NV'),
            Type.Literal('NY'),
            Type.Literal('OH'),
            Type.Literal('OK'),
            Type.Literal('OR'),
            Type.Literal('PA'),
            Type.Literal('RI'),
            Type.Literal('SC'),
            Type.Literal('SD'),
            Type.Literal('TN'),
            Type.Literal('TX'),
            Type.Literal('UT'),
            Type.Literal('VA'),
            Type.Literal('VT'),
            Type.Literal('WA'),
            Type.Literal('WI'),
            Type.Literal('WV'),
            Type.Literal('WY'),
          ]),
        ),
        province: Type.Optional(
          Type.Union([
            Type.Literal('AB'),
            Type.Literal('BC'),
            Type.Literal('MB'),
            Type.Literal('NB'),
            Type.Literal('NL'),
            Type.Literal('NT'),
            Type.Literal('NS'),
            Type.Literal('NU'),
            Type.Literal('ON'),
            Type.Literal('PE'),
            Type.Literal('QC'),
            Type.Literal('SK'),
            Type.Literal('YT'),
          ]),
        ),
        city: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fax_line/create', tbValidator('json', FaxLineCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line',
    tbValidator('query', Type.Object({ number: Type.String({ examples: ['123-123-1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fax_line', tbValidator('json', FaxLineDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/list',
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(
          Type.String({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_team_lines: Type.Optional(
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
  .put('/fax_line/remove_user', tbValidator('json', FaxLineRemoveUserRequestSchema), (c) => { throw new Error('Not implemented') })
