import { t, type UnwrapSchema } from 'elysia'
import { WindowsHostingSchema } from '../../components/schemas'

export const WindowshostingsModel = {
  GetWindowsHostingsQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetWindowsHostingsResponse200: t.Array(WindowsHostingSchema),
  GetWindowsHostingParams: t.Object({ domainName: t.String() }),
  GetWindowsHostingQuery: t.Object({
    domain_name: t.String({ description: 'The Windows hosting domain name.' }),
  }),
} as const

export type WindowshostingsModel = {
  [k in keyof typeof WindowshostingsModel]: UnwrapSchema<(typeof WindowshostingsModel)[k]>
}
