import { Elysia } from 'elysia'
import {
  EventSchema,
  IamApiKeySchema,
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  IamServicePolicyRuleSchema,
  LabelsSchema,
  UserSchema,
} from '../../components/schemas'
import { EventModel } from './model'

export const event = new Elysia()
  .model({
    Event: EventSchema,
    IamApiKey: IamApiKeySchema,
    IamAssumeRolePolicy: IamAssumeRolePolicySchema,
    IamPolicy: IamPolicySchema,
    IamRole: IamRoleSchema,
    IamServicePolicy: IamServicePolicySchema,
    IamServicePolicyRule: IamServicePolicyRuleSchema,
    Labels: LabelsSchema,
    User: UserSchema,
  })
  .get('/event', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventModel.listEventsQuery,
    response: { 200: EventModel.listEventsResponse200 },
    detail: {
      tags: ['event'],
      summary: 'List Events',
      description:
        'Retrieve Mutation Events for a given date range. Defaults to retrieving Events for the past 24 hours.\n         Both a `from` and `to` arguments can be specified to filter Events over a specific period.\n         Events will be the the most descriptive possible but not all fields are mandatory',
      operationId: 'list-events',
    },
  })
