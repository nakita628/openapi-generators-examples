import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  FolderReferenceSchema,
  IntegrationMappingSchema,
  IntegrationMappingBaseSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingPartnerItemSlackSchema,
  IntegrationMappingPartnerItemTeamsSchema,
  IntegrationMappingPartnerItemTeamsCreateRequestSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
  UserBaseSchema,
  UserIntegrationMappingsSchema,
} from '../../components/schemas'
import { IntegrationMappingsModel } from './model'

export const integrationMappings = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    FolderReference: FolderReferenceSchema,
    IntegrationMapping: IntegrationMappingSchema,
    IntegrationMappingBase: IntegrationMappingBaseSchema,
    IntegrationMappingBoxItemSlack: IntegrationMappingBoxItemSlackSchema,
    IntegrationMappingPartnerItemSlack: IntegrationMappingPartnerItemSlackSchema,
    IntegrationMappingPartnerItemTeams: IntegrationMappingPartnerItemTeamsSchema,
    IntegrationMappingPartnerItemTeamsCreateRequest:
      IntegrationMappingPartnerItemTeamsCreateRequestSchema,
    IntegrationMappingSlackCreateRequest: IntegrationMappingSlackCreateRequestSchema,
    IntegrationMappingSlackOptions: IntegrationMappingSlackOptionsSchema,
    IntegrationMappingTeams: IntegrationMappingTeamsSchema,
    IntegrationMappingTeamsCreateRequest: IntegrationMappingTeamsCreateRequestSchema,
    IntegrationMappings: IntegrationMappingsSchema,
    IntegrationMappingsTeams: IntegrationMappingsTeamsSchema,
    UserBase: UserBaseSchema,
    UserIntegrationMappings: UserIntegrationMappingsSchema,
  })
  .get('/integration_mappings/slack', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationMappingsModel.get_integration_mappings_slackQuery,
    response: {
      200: 'IntegrationMappings',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'List Slack integration mappings',
      description:
        "Lists [Slack integration mappings](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack) in a users' enterprise.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      operationId: 'get_integration_mappings_slack',
    },
  })
  .post('/integration_mappings/slack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationMappingSlackCreateRequest',
    response: {
      201: 'IntegrationMapping',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Create Slack integration mapping',
      description:
        'Creates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack)\nby mapping a Slack channel to a Box item.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'post_integration_mappings_slack',
    },
  })
  .put('/integration_mappings/slack/:integration_mapping_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationMappingsModel.put_integration_mappings_slack_idParams,
    body: IntegrationMappingsModel.put_integration_mappings_slack_idBody,
    response: {
      200: 'IntegrationMapping',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Update Slack integration mapping',
      description:
        'Updates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\nSupports updating the Box folder ID and options.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'put_integration_mappings_slack_id',
    },
  })
  .delete('/integration_mappings/slack/:integration_mapping_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationMappingsModel.delete_integration_mappings_slack_idParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Delete Slack integration mapping',
      description:
        'Deletes a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\n\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'delete_integration_mappings_slack_id',
    },
  })
  .get('/integration_mappings/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationMappingsModel.get_integration_mappings_teamsQuery,
    response: {
      200: 'IntegrationMappingsTeams',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'List Teams integration mappings',
      description:
        "Lists [Teams integration mappings](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams) in a users' enterprise.\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      operationId: 'get_integration_mappings_teams',
    },
  })
  .post('/integration_mappings/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationMappingTeamsCreateRequest',
    response: {
      201: 'IntegrationMappingTeams',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Create Teams integration mapping',
      description:
        'Creates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams)\nby mapping a Teams channel to a Box item.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'post_integration_mappings_teams',
    },
  })
  .put('/integration_mappings/teams/:integration_mapping_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationMappingsModel.put_integration_mappings_teams_idParams,
    body: IntegrationMappingsModel.put_integration_mappings_teams_idBody,
    response: {
      200: 'IntegrationMappingTeams',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Update Teams integration mapping',
      description:
        'Updates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nSupports updating the Box folder ID and options.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'put_integration_mappings_teams_id',
    },
  })
  .delete('/integration_mappings/teams/:integration_mapping_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationMappingsModel.delete_integration_mappings_teams_idParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Integration mappings'],
      summary: 'Delete Teams integration mapping',
      description:
        'Deletes a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      operationId: 'delete_integration_mappings_teams_id',
    },
  })
