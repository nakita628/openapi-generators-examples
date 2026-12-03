import { Elysia } from 'elysia'
import { AssociationSessionSchema } from '../../components/schemas'
import { AssociationsessionsModel } from './model'

export const associationsessions = new Elysia()
  .model({ AssociationSession: AssociationSessionSchema })
  .get('/associationsessions/start', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssociationsessionsModel.adsensehostAssociationsessionsStartQuery,
    response: { 200: 'AssociationSession' },
    detail: {
      tags: ['associationsessions'],
      description:
        'Create an association session for initiating an association with an AdSense user.',
      operationId: 'adsensehost.associationsessions.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/associationsessions/verify', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssociationsessionsModel.adsensehostAssociationsessionsVerifyQuery,
    response: { 200: 'AssociationSession' },
    detail: {
      tags: ['associationsessions'],
      description:
        'Verify an association session after the association callback returns from AdSense signup.',
      operationId: 'adsensehost.associationsessions.verify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
