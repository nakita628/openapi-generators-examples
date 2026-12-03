import { Elysia, t } from 'elysia'
import { GetSuggestedInvitesModel } from './model'

export const getSuggestedInvites = new Elysia().post('/get_suggested_invites', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetSuggestedInvitesModel.postGet_suggested_invitesBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'find users to invite based on phone number.',
    description:
      "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
    operationId: 'postGet_suggested_invites',
  },
})
