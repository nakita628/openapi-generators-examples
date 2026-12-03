import { t, type UnwrapSchema } from 'elysia'

export const MbusModel = {
  getParams: t.Object({
    device: t.String({
      example: 'ttyAMA0',
      description:
        'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
    }),
    baudrate: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('300'),
            t.Literal('600'),
            t.Literal('1200'),
            t.Literal('2400'),
            t.Literal('4800'),
            t.Literal('9600'),
          ]),
          t.UnionEnum([300, 600, 1200, 2400, 4800, 9600], {
            example: 2400,
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 300 | 600 | 1200 | 2400 | 4800 | 9600 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
    address: t.String({
      minLength: 1,
      maxLength: 16,
      example: '48',
      description: 'Slave address (primary or secondary)',
    }),
  }),
  getMultiParams: t.Object({
    device: t.String({
      example: 'ttyAMA0',
      description:
        'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
    }),
    baudrate: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('300'),
            t.Literal('600'),
            t.Literal('1200'),
            t.Literal('2400'),
            t.Literal('4800'),
            t.Literal('9600'),
          ]),
          t.UnionEnum([300, 600, 1200, 2400, 4800, 9600], {
            example: 2400,
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 300 | 600 | 1200 | 2400 | 4800 | 9600 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
    address: t.String({
      minLength: 1,
      maxLength: 16,
      example: '48',
      description: 'Slave address (primary or secondary)',
    }),
    maxframes: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 250,
      example: 16,
      description: 'Max frames to listen for',
    }),
  }),
  scanParams: t.Object({
    device: t.String({
      example: 'ttyAMA0',
      description:
        'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
    }),
    baudrate: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('300'),
            t.Literal('600'),
            t.Literal('1200'),
            t.Literal('2400'),
            t.Literal('4800'),
            t.Literal('9600'),
          ]),
          t.UnionEnum([300, 600, 1200, 2400, 4800, 9600], {
            example: 2400,
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 300 | 600 | 1200 | 2400 | 4800 | 9600 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
  }),
} as const

export type MbusModel = { [k in keyof typeof MbusModel]: UnwrapSchema<(typeof MbusModel)[k]> }
