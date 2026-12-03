import { Elysia } from 'elysia'
import {
  AccountOptionSchema,
  BrandingSchema,
  ConfigAccountSchema,
  ConfigurationSchema,
  CustomerSchema,
  FeesSchema,
  FeesSupplierSchema,
  GroupingSchema,
  GroupingLevelsSchema,
  GroupingPeriodSchema,
  HalRefSchema,
  IntegrationSchema,
  IntegrationsSchema,
  InvoiceLevelSelectionSchema,
  InvoiceLineLevelSelectionSchema,
  InvoiceStatusSchema,
  LinksSchema,
  NewPaymentsSchema,
  NewTaxRatesSchema,
  OptionSchema,
  PagingInfoSchema,
  PaymentsSchema,
  SalesSchema,
  SyncFlowUrlSchema,
  TaxRateAmountSchema,
  TaxRateMappingSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    AccountOption: AccountOptionSchema,
    Branding: BrandingSchema,
    ConfigAccount: ConfigAccountSchema,
    Configuration: ConfigurationSchema,
    Customer: CustomerSchema,
    Fees: FeesSchema,
    FeesSupplier: FeesSupplierSchema,
    Grouping: GroupingSchema,
    GroupingLevels: GroupingLevelsSchema,
    GroupingPeriod: GroupingPeriodSchema,
    HalRef: HalRefSchema,
    Integration: IntegrationSchema,
    Integrations: IntegrationsSchema,
    InvoiceLevelSelection: InvoiceLevelSelectionSchema,
    InvoiceLineLevelSelection: InvoiceLineLevelSelectionSchema,
    InvoiceStatus: InvoiceStatusSchema,
    Links: LinksSchema,
    NewPayments: NewPaymentsSchema,
    NewTaxRates: NewTaxRatesSchema,
    Option: OptionSchema,
    PagingInfo: PagingInfoSchema,
    Payments: PaymentsSchema,
    Sales: SalesSchema,
    SyncFlowUrl: SyncFlowUrlSchema,
    TaxRateAmount: TaxRateAmountSchema,
    TaxRateMapping: TaxRateMappingSchema,
  })
  .get('/config/companies/:companyId/sync/commerce', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Configuration' },
    detail: {
      tags: ['Configuration'],
      summary: 'Retrieve config preferences set for a company.',
      description: 'Retrieve current config preferences.',
      operationId: 'get-configuration',
    },
  })
  .post('/config/companies/:companyId/sync/commerce', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Configuration' },
    detail: {
      tags: ['Configuration'],
      summary: 'Create or update configuration.',
      description: 'Make changes to configuration preferences.',
      operationId: 'set-configuration',
    },
  })
  .get('/config/integrations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Integrations' },
    detail: {
      tags: ['Integrations'],
      summary: "List information on Codat's supported integrations",
      description:
        'Retrieve a list of available integrations support by datatype and state of release.',
      operationId: 'list-integrations',
    },
  })
  .get('/config/integrations/:platformKey/branding', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConfigModel.getIntegrationBrandingParams,
    response: { 200: 'Branding' },
    detail: {
      tags: ['Integrations'],
      summary: 'Get branding for an integration',
      description: 'Retrieve Integration branding assets.',
      operationId: 'get-integration-branding',
    },
  })
  .get('/config/sync/commerce/:commerceKey/:accountingKey/start', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConfigModel.getSyncFlowUrlParams,
    query: ConfigModel.getSyncFlowUrlQuery,
    response: { 200: 'SyncFlowUrl' },
    detail: {
      tags: ['Sync flow preferences'],
      summary: 'Retrieve sync flow url',
      description: 'Get a URL for Sync Flow including a one time passcode.',
      operationId: 'get-sync-flow-url',
    },
  })
