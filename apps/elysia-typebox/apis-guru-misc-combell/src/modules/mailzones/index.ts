import { Elysia, t } from 'elysia'
import {
  AliasSchema,
  AntiSpamSchema,
  AntiSpamTypesSchema,
  BadRequestResponseSchema,
  CatchAllSchema,
  CreateAliasRequestSchema,
  CreateCatchAllRequestSchema,
  CreateSmtpDomainRequestSchema,
  MailZoneSchema,
  MailZoneAccountSchema,
  SmtpDomainSchema,
  UpdateAliasRequestSchema,
  UpdateAntiSpamRequestSchema,
  UpdateSmtpDomainRequestSchema,
  ValidationErrorMessageSchema,
} from '../../components/schemas'
import { MailzonesModel } from './model'

export const mailzones = new Elysia()
  .model({
    Alias: AliasSchema,
    AntiSpam: AntiSpamSchema,
    AntiSpamTypes: AntiSpamTypesSchema,
    BadRequestResponse: BadRequestResponseSchema,
    CatchAll: CatchAllSchema,
    CreateAliasRequest: CreateAliasRequestSchema,
    CreateCatchAllRequest: CreateCatchAllRequestSchema,
    CreateSmtpDomainRequest: CreateSmtpDomainRequestSchema,
    MailZone: MailZoneSchema,
    MailZoneAccount: MailZoneAccountSchema,
    SmtpDomain: SmtpDomainSchema,
    UpdateAliasRequest: UpdateAliasRequestSchema,
    UpdateAntiSpamRequest: UpdateAntiSpamRequestSchema,
    UpdateSmtpDomainRequest: UpdateSmtpDomainRequestSchema,
    ValidationErrorMessage: ValidationErrorMessageSchema,
  })
  .get('/mailzones/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.GetMailZoneParams,
    query: MailzonesModel.GetMailZoneQuery,
    response: { 200: 'MailZone' },
    detail: { tags: ['Mail zones'], summary: 'Get the mail zone.', operationId: 'GetMailZone' },
  })
  .post('/mailzones/:domainName/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.CreateAliasParams,
    query: MailzonesModel.CreateAliasQuery,
    body: 'CreateAliasRequest',
    response: { 201: t.Void(), 400: 'BadRequestResponse' },
    detail: { tags: ['Mail zones'], summary: 'Create a new alias', operationId: 'CreateAlias' },
  })
  .put('/mailzones/:domainName/aliases/:emailAddress', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.ConfigureAliasParams,
    query: MailzonesModel.ConfigureAliasQuery,
    body: 'UpdateAliasRequest',
    response: { 202: t.Void(), 400: 'BadRequestResponse' },
    detail: { tags: ['Mail zones'], summary: 'Configure a alias', operationId: 'ConfigureAlias' },
  })
  .delete('/mailzones/:domainName/aliases/:emailAddress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.DeleteAliasParams,
    query: MailzonesModel.DeleteAliasQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Mail zones'], summary: 'Delete a alias', operationId: 'DeleteAlias' },
  })
  .put('/mailzones/:domainName/antispam', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.ConfigureAntiSpamParams,
    query: MailzonesModel.ConfigureAntiSpamQuery,
    body: 'UpdateAntiSpamRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Mail zones'],
      summary: 'Configure anti-spam for mail zone',
      operationId: 'ConfigureAntiSpam',
    },
  })
  .post('/mailzones/:domainName/catchall', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.CreateCatchAllParams,
    query: MailzonesModel.CreateCatchAllQuery,
    body: 'CreateCatchAllRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['Mail zones'],
      summary: 'Create a catch-all on the mail zone',
      operationId: 'CreateCatchAll',
    },
  })
  .delete('/mailzones/:domainName/catchall/:emailAddress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.DeleteCatchAllParams,
    query: MailzonesModel.DeleteCatchAllQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Mail zones'],
      summary: 'Delete a catch-all on the mail zone',
      operationId: 'DeleteCatchAll',
    },
  })
  .post('/mailzones/:domainName/smtpdomains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.CreateSmtpDomainParams,
    query: MailzonesModel.CreateSmtpDomainQuery,
    body: 'CreateSmtpDomainRequest',
    response: { 201: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['Mail zones'],
      summary: 'Create an extra smtp domain',
      operationId: 'CreateSmtpDomain',
    },
  })
  .put('/mailzones/:domainName/smtpdomains/:hostname', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.ConfigureSmtpDomainParams,
    query: MailzonesModel.ConfigureSmtpDomainQuery,
    body: 'UpdateSmtpDomainRequest',
    response: { 202: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['Mail zones'],
      summary: 'Configure an extra smtp domain',
      operationId: 'ConfigureSmtpDomain',
    },
  })
  .delete('/mailzones/:domainName/smtpdomains/:hostname', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailzonesModel.DeleteSmtpDomainParams,
    query: MailzonesModel.DeleteSmtpDomainQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Mail zones'],
      summary: 'Delete an extra smtp domain',
      operationId: 'DeleteSmtpDomain',
    },
  })
