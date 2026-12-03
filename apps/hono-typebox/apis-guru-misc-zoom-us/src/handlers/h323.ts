import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_number: Type.Optional(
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
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    tbValidator(
      'json',
      Type.Object(
        {
          encryption: Type.Union([Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')], {
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Type.String({ description: 'Device IP.' }),
          name: Type.String({ maxLength: 64, description: 'Device name.' }),
          protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        },
        { description: 'The H.323/SIP device object.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          encryption: Type.Union([Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')], {
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Type.String({ description: 'Device IP.' }),
          name: Type.String({ maxLength: 64, description: 'Device name.' }),
          protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        },
        { description: 'The H.323/SIP device object.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/h323/devices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/h323/devices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          encryption: Type.Union([Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')], {
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Type.String({ description: 'Device IP.' }),
          name: Type.String({ maxLength: 64, description: 'Device name.' }),
          protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        },
        { description: 'The H.323/SIP device object.' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          encryption: Type.Union([Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')], {
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Type.String({ description: 'Device IP.' }),
          name: Type.String({ maxLength: 64, description: 'Device name.' }),
          protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        },
        { description: 'The H.323/SIP device object.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
