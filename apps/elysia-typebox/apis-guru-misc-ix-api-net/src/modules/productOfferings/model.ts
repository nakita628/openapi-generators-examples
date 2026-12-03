import { t, type UnwrapSchema } from 'elysia'
import { ProblemResponseSchema, ProductOfferingPartialSchema } from '../../components/schemas'

export const ProductOfferingsModel = {
  product_offerings_listQuery: t.Object({
    id: t.Optional(t.Array(t.String(), { example: 'id1,id2,id3' })),
    type: t.Optional(
      t.UnionEnum(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc'], {
        default: undefined,
      }),
    ),
    name: t.Optional(t.String()),
    handover_metro_area: t.Optional(t.String()),
    handover_metro_area_network: t.Optional(t.String()),
    service_metro_area: t.Optional(t.String()),
    service_metro_area_network: t.Optional(t.String()),
    service_provider: t.Optional(t.String()),
    downgrade_allowed: t.Optional(t.UnionEnum(['true', 'true'], { default: undefined })),
    upgrade_allowed: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    bandwidth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    physical_port_speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    service_provider_region: t.Optional(t.String()),
    service_provider_pop: t.Optional(t.String()),
    delivery_method: t.Optional(t.UnionEnum(['dedicated', 'shared'], { default: undefined })),
    cloud_key: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  product_offerings_listResponse200: t.Array(ProductOfferingPartialSchema),
  product_offerings_listResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  product_offerings_listResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  product_offerings_listResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  product_offerings_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  product_offerings_readResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  product_offerings_readResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  product_offerings_readResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
} as const

export type ProductOfferingsModel = {
  [k in keyof typeof ProductOfferingsModel]: UnwrapSchema<(typeof ProductOfferingsModel)[k]>
}
