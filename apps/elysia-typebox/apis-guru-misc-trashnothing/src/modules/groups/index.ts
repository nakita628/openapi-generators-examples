import { Elysia, t } from 'elysia'
import { GroupSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ Group: GroupSchema })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.search_groupsQuery,
    response: { 200: GroupsModel.search_groupsResponse200, 400: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Search groups',
      operationId: 'search_groups',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/groups/multiple', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.get_groups_by_idsQuery,
    response: { 200: GroupsModel.get_groups_by_idsResponse200, 400: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Retrieve multiple groups',
      operationId: 'get_groups_by_ids',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .post('/groups/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.join_groupsBody,
    response: { 200: GroupsModel.join_groupsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Join groups',
      description:
        "Request membership to one or more groups. <br /><br /> NOTE: Any group with a has_questions field set to true will also require answers to the groups' new member questionnaire to be submitted.  Groups waiting for answers will have their membership field set to 'pending-questions'.  And the questionnaire that needs to be answered can be found in the membership.questionnaire field of the group after a subscribe request is made to that group.\n",
      operationId: 'join_groups',
    },
  })
  .get('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groupParams,
    response: { 200: 'Group', 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Retrieve a group',
      operationId: 'get_group',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .post('/groups/:group_id/answers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.submit_answersParams,
    body: GroupsModel.submit_answersBody,
    response: { 200: 'Group', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Submit group answers',
      description:
        'Submits answers to a groups\' membership questionnaire. <br /><br /> The request body should be a JSON object mapping each question from the group membership.questionnaire.questions field to an answer (eg. {"Where do you live?": "New York City"} ). All questions are required so no null or empty string answers are allowed.\n',
      operationId: 'submit_answers',
    },
  })
  .post('/groups/:group_id/contact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.contact_moderatorsParams,
    body: GroupsModel.contact_moderatorsBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['groups'],
      summary: 'Contact group moderators',
      operationId: 'contact_moderators',
    },
  })
  .post('/groups/:group_id/unsubscribe', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.leave_groupParams,
    response: { 200: 'Group', 400: t.Void(), 404: t.Void() },
    detail: { tags: ['groups'], summary: 'Leave a group', operationId: 'leave_group' },
  })
