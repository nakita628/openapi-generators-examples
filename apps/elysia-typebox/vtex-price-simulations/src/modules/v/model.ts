import { t, type UnwrapSchema } from 'elysia'

export const VModel = {
  post_vCustomPricesRulesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  post_vCustomPricesRulesBody: t.Object(
    {
      email: t.Optional(t.Unknown()),
      orderType: t.Optional(
        t.String({ title: 'orderType', description: 'Order type', default: '' }),
      ),
      pricetable: t.String({
        title: 'pricetable',
        description: 'Name of the Price Table associated with the scenario',
        default: '',
      }),
      state: t.Optional(
        t.String({ title: 'state', description: 'Delivery location', default: '' }),
      ),
    },
    { default: {} },
  ),
  post_vCustomPricesRulesResponse200: t.Object(
    {
      email: t.Optional(t.Unknown()),
      id: t.Integer({
        maximum: 9007199254740991,
        title: 'id',
        description: 'Price association ID',
        default: '',
      }),
      orderType: t.Optional(
        t.String({ title: 'orderType', description: 'Order type', default: '' }),
      ),
      pricetable: t.String({
        title: 'pricetable',
        description: 'Name of the Price Table associated with the scenario',
        default: '',
      }),
      state: t.Optional(
        t.String({ title: 'state', description: 'Delivery location', default: '' }),
      ),
    },
    { default: {} },
  ),
  get_vCustomPricesRulesByPriceAssociationIdParams: t.Object({
    priceAssociationId: t.Integer({ maximum: 9007199254740991, default: 1 }),
  }),
  get_vCustomPricesRulesByPriceAssociationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  get_vCustomPricesRulesByPriceAssociationIdResponse200: t.Object(
    {
      email: t.Optional(t.Unknown()),
      id: t.Integer({
        maximum: 9007199254740991,
        title: 'id',
        description: 'Price association ID',
        default: '',
      }),
      orderType: t.Optional(
        t.String({ title: 'orderType', description: 'Order type', default: '' }),
      ),
      pricetable: t.String({
        title: 'pricetable',
        description: 'Name of the Price Table associated with the scenario',
        default: '',
      }),
      state: t.Optional(
        t.String({ title: 'state', description: 'Delivery location', default: '' }),
      ),
    },
    { default: {} },
  ),
  put_vCustomPricesRulesByPriceAssociationIdParams: t.Object({
    priceAssociationId: t.Integer({ maximum: 9007199254740991, default: 1 }),
  }),
  put_vCustomPricesRulesByPriceAssociationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  put_vCustomPricesRulesByPriceAssociationIdBody: t.Object(
    {
      orderType: t.String({ title: 'orderType', description: 'Order type', default: 'orderType' }),
      pricetable: t.String({
        title: 'pricetable',
        description: 'Name of the Price Table associated with the scenario',
        default: 'pricetable1',
      }),
      state: t.String({ title: 'state', description: 'Delivery location', default: 'RR' }),
    },
    { title: 'Request body', default: {} },
  ),
  put_vCustomPricesRulesByPriceAssociationIdResponse200: t.Object(
    {
      email: t.Optional(t.Unknown()),
      id: t.Integer({
        maximum: 9007199254740991,
        title: 'id',
        description: 'Price association ID',
        default: '',
      }),
      orderType: t.Optional(
        t.String({ title: 'orderType', description: 'Order type', default: '' }),
      ),
      pricetable: t.String({
        title: 'pricetable',
        description: 'Name of the Price Table associated with the scenario',
        default: '',
      }),
      state: t.Optional(
        t.String({ title: 'state', description: 'Delivery location', default: '' }),
      ),
    },
    { default: {} },
  ),
  delete_vCustomPricesRulesByPriceAssociationIdParams: t.Object({
    priceAssociationId: t.Integer({ maximum: 9007199254740991, default: 1 }),
  }),
  delete_vCustomPricesRulesByPriceAssociationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  delete_vCustomPricesRulesByPriceAssociationIdResponse200: t.String({
    default: 'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
  }),
  get_vCustomPricesSessionSchemaHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  get_vCustomPricesSessionSchemaResponse200: t.Object(
    {
      fields: t.Array(
        t.Object(
          {
            name: t.String({ title: 'name', description: 'Criteria name', default: 'orderType' }),
            type: t.String({ title: 'type', description: 'Criteria type', default: 'string' }),
          },
          { default: { name: 'orderType', type: 'string' } },
        ),
        {
          title: 'fields',
          description: 'Order Configuration criteria',
          default: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        },
      ),
      useEmail: t.Optional(
        t.Boolean({
          title: 'useEmail',
          description: "If the custom price should use the user's e-mail to validate it",
          default: true,
        }),
      ),
    },
    {
      title: 'Request body',
      default: {
        fields: [
          { name: 'orderType', type: 'string' },
          { name: 'state', type: 'string' },
        ],
        useEmail: true,
      },
    },
  ),
  post_vCustomPricesSessionSchemaHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  post_vCustomPricesSessionSchemaBody: t.Object(
    {
      fields: t.Array(
        t.Object(
          {
            name: t.String({ title: 'name', description: 'Criteria name', default: 'orderType' }),
            type: t.String({ title: 'type', description: 'Criteria type', default: 'string' }),
          },
          { default: { name: 'orderType', type: 'string' } },
        ),
        {
          title: 'fields',
          description: 'Order Configuration criteria',
          default: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        },
      ),
      useEmail: t.Optional(
        t.Boolean({
          title: 'useEmail',
          description: "If the custom price should use the user's e-mail to validate it",
          default: true,
        }),
      ),
    },
    {
      title: 'Request body',
      default: {
        fields: [
          { name: 'orderType', type: 'string' },
          { name: 'state', type: 'string' },
        ],
        useEmail: true,
      },
    },
  ),
  post_vCustomPricesSessionSchemaResponse200: t.Object(
    {
      fields: t.Array(
        t.Object(
          {
            name: t.String({ title: 'name', description: 'Criteria name', default: 'orderType' }),
            type: t.String({ title: 'type', description: 'Criteria type', default: 'string' }),
          },
          { default: { name: 'orderType', type: 'string' } },
        ),
        {
          title: 'fields',
          description: 'Order Configuration criteria',
          default: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
        },
      ),
      useEmail: t.Optional(
        t.Boolean({
          title: 'useEmail',
          description: "If the custom price should use the user's e-mail to validate it",
          default: true,
        }),
      ),
    },
    {
      title: 'Request body',
      default: {
        fields: [
          { name: 'orderType', type: 'string' },
          { name: 'state', type: 'string' },
        ],
        useEmail: true,
      },
    },
  ),
} as const

export type VModel = { [k in keyof typeof VModel]: UnwrapSchema<(typeof VModel)[k]> }
