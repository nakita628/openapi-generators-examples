import { t, type UnwrapSchema } from 'elysia'

export const BrandsModel = {
  listBrandsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  retrieveBrandParams: t.Object({ id: t.String() }),
  retrieveBrandHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type BrandsModel = { [k in keyof typeof BrandsModel]: UnwrapSchema<(typeof BrandsModel)[k]> }
