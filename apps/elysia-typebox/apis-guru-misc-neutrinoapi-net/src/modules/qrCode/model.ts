import { t, type UnwrapSchema } from 'elysia'

export const QrCodeModel = {
  QRCodeBody: t.Object({
    'bg-color': t.Optional(
      t.String({ description: 'The QR code background color', default: '#ffffff' }),
    ),
    content: t.String({
      description: 'The content to encode into the QR code (e.g. a URL or a phone number)',
    }),
    'fg-color': t.Optional(
      t.String({ description: 'The QR code foreground color', default: '#000000' }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the QR code (in px)',
        default: 256,
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the QR code (in px)',
        default: 256,
      }),
    ),
  }),
  QRCodeResponse200: t.File({ default: '' }),
} as const

export type QrCodeModel = { [k in keyof typeof QrCodeModel]: UnwrapSchema<(typeof QrCodeModel)[k]> }
