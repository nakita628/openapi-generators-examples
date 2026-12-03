import { Elysia, t } from 'elysia'
import {
  AS2TransportSchema,
  BlobStoreTransportSchema,
  CustomConfigurationSchema,
  NullTransportSchema,
  OrganizationSchema,
  ReceiverSchema,
  RedoxConfigurationSchema,
  SFTPTransportSchema,
  SenderSchema,
  SettingMetadataSchema,
  StandardHL7ConfigurationSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    AS2Transport: AS2TransportSchema,
    BlobStoreTransport: BlobStoreTransportSchema,
    CustomConfiguration: CustomConfigurationSchema,
    NullTransport: NullTransportSchema,
    Organization: OrganizationSchema,
    Receiver: ReceiverSchema,
    RedoxConfiguration: RedoxConfigurationSchema,
    SFTPTransport: SFTPTransportSchema,
    Sender: SenderSchema,
    SettingMetadata: SettingMetadataSchema,
    StandardHL7Configuration: StandardHL7ConfigurationSchema,
  })
  .get('/settings/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsOrganizationsResponse200 },
    detail: {
      tags: [],
      description: 'The settings for all organizations of the system. Must have admin access.',
      operationId: 'getSettingsOrganizations',
      security: [{ OAuth2: ['system_admin'] }],
    },
  })
  .head('/settings/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrived the last modified for all settings of the system. Must have admin access.',
      operationId: 'headSettingsOrganizations',
      security: [{ OAuth2: ['system_admin'] }],
    },
  })
  .get('/settings/organizations/:organizationName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsOrganizationsByOrganizationNameParams,
    response: { 200: 'Organization' },
    detail: {
      tags: [],
      description: 'A single organization settings',
      operationId: 'getSettingsOrganizationsByOrganizationName',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/settings/organizations/:organizationName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsOrganizationsByOrganizationNameParams,
    body: 'Organization',
    response: { 200: 'Organization', 201: 'Organization', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'Create or update the direct settings associated with an organization',
      operationId: 'putSettingsOrganizationsByOrganizationName',
      security: [{ OAuth2: ['system_admin'] }],
    },
  })
  .delete('/settings/organizations/:organizationName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsOrganizationsByOrganizationNameParams,
    response: { 200: 'Organization', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an organization (and the associated receivers and senders)',
      operationId: 'deleteSettingsOrganizationsByOrganizationName',
      security: [{ OAuth2: ['system_admin'] }],
    },
  })
  .get('/settings/organizations/:organizationName/receivers', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsOrganizationsByOrganizationNameReceiversParams,
    response: {
      200: SettingsModel.getSettingsOrganizationsByOrganizationNameReceiversResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: [],
      description: 'A list of receivers and their current settings',
      operationId: 'getSettingsOrganizationsByOrganizationNameReceivers',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/settings/organizations/:organizationName/receivers/:receiverName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams,
    response: { 200: 'Receiver', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'The settings of a single of receiver',
      operationId: 'getSettingsOrganizationsByOrganizationNameReceiversByReceiverName',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SettingsModel.putSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams,
      body: 'Receiver',
      response: { 200: 'Receiver', 201: 'Receiver', 400: t.Void(), 401: t.Void() },
      detail: {
        tags: [],
        description: 'Update a single reciever',
        operationId: 'putSettingsOrganizationsByOrganizationNameReceiversByReceiverName',
        security: [{ OAuth2: ['org_admin'] }],
      },
    },
  )
  .delete('/settings/organizations/:organizationName/receivers/:receiverName', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      SettingsModel.deleteSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams,
    response: { 200: 'Receiver', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'Delete a receiver',
      operationId: 'deleteSettingsOrganizationsByOrganizationNameReceiversByReceiverName',
      security: [{ OAuth2: ['org_admin'] }],
    },
  })
  .get('/settings/organizations/:organizationName/senders', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsOrganizationsByOrganizationNameSendersParams,
    response: {
      200: SettingsModel.getSettingsOrganizationsByOrganizationNameSendersResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: [],
      description: 'A list of senders',
      operationId: 'getSettingsOrganizationsByOrganizationNameSenders',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/settings/organizations/:organizationName/senders/:senderName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsOrganizationsByOrganizationNameSendersBySenderNameParams,
    response: { 200: 'Sender', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'The settings of a single of sender',
      operationId: 'getSettingsOrganizationsByOrganizationNameSendersBySenderName',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/settings/organizations/:organizationName/senders/:senderName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.putSettingsOrganizationsByOrganizationNameSendersBySenderNameParams,
    body: 'Sender',
    response: {
      200: SettingsModel.putSettingsOrganizationsByOrganizationNameSendersBySenderNameResponse200,
      201: SettingsModel.putSettingsOrganizationsByOrganizationNameSendersBySenderNameResponse201,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Update a single sender',
      operationId: 'putSettingsOrganizationsByOrganizationNameSendersBySenderName',
      security: [{ OAuth2: ['org_admin'] }],
    },
  })
  .delete('/settings/organizations/:organizationName/senders/:senderName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteSettingsOrganizationsByOrganizationNameSendersBySenderNameParams,
    response: { 200: 'Sender', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: [],
      description: 'Delete a sender',
      operationId: 'deleteSettingsOrganizationsByOrganizationNameSendersBySenderName',
      security: [{ OAuth2: ['org_admin'] }],
    },
  })
