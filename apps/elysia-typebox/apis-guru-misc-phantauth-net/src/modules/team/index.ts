import { Elysia } from 'elysia'
import { TeamModel } from './model'

export const team = new Elysia().get('/team/:teamname', ({ params }) => { throw new Error('Not implemented') }, {
  params: TeamModel.getTeamByTeamnameParams,
  response: { 200: TeamModel.getTeamByTeamnameResponse200 },
  detail: {
    tags: ['Team'],
    summary: 'Get a Team',
    description:
      'Use this endpoint to generate a random group of users. The team is generated in a deterministic way, on the basis of the team name given as the path parameter.\nIn the case of identical team names, the endpoint will generate the same team object. The properties of the generated team object are randomly generated on the basis of the team name.\nIn lack of a team name, all calls generate a different team object to the randomly generated team name.',
    operationId: 'getTeamByTeamname',
  },
})
