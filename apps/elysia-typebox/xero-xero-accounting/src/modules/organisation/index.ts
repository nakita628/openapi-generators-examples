import { Elysia } from 'elysia'
import {
  ActionSchema,
  ActionsSchema,
  AddressForOrganisationSchema,
  BillSchema,
  CISOrgSettingSchema,
  CISOrgSettingsSchema,
  CountryCodeSchema,
  CurrencyCodeSchema,
  ExternalLinkSchema,
  OrganisationSchema,
  OrganisationsSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  TimeZoneSchema,
} from '../../components/schemas'
import { OrganisationModel } from './model'

export const organisation = new Elysia()
  .model({
    Action: ActionSchema,
    Actions: ActionsSchema,
    AddressForOrganisation: AddressForOrganisationSchema,
    Bill: BillSchema,
    CISOrgSetting: CISOrgSettingSchema,
    CISOrgSettings: CISOrgSettingsSchema,
    CountryCode: CountryCodeSchema,
    CurrencyCode: CurrencyCodeSchema,
    ExternalLink: ExternalLinkSchema,
    Organisation: OrganisationSchema,
    Organisations: OrganisationsSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    TimeZone: TimeZoneSchema,
  })
  .get('/Organisation', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OrganisationModel.getOrganisationsHeaders,
    response: { 200: 'Organisations' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves Xero organisation details',
      operationId: 'getOrganisations',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/Organisation/Actions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OrganisationModel.getOrganisationActionsHeaders,
    response: { 200: 'Actions' },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a list of the key actions your app has permission to perform in the connected Xero organisation.',
      operationId: 'getOrganisationActions',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/Organisation/:OrganisationID/CISSettings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganisationModel.getOrganisationCISSettingsParams,
    headers: OrganisationModel.getOrganisationCISSettingsHeaders,
    response: { 200: 'CISOrgSettings' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves the CIS settings for the Xero organistaion.',
      operationId: 'getOrganisationCISSettings',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
