import { Elysia } from 'elysia'
import {
  AddressableListSchema,
  CompanyDataSchema,
  ContactSchema,
  ContactCompaniesSchema,
  ContactLocationSchema,
  ContactNotesSchema,
  ContactSocialProfilesSchema,
  ContactSubscriptionTypesSchema,
  ContactTagsSchema,
  ConvertVisitorRequestSchema,
  ErrorSchema,
  MergeHistoryItemSchema,
  SocialProfileSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
} from '../../components/schemas'
import { VisitorsModel } from './model'

export const visitors = new Elysia()
  .model({
    AddressableList: AddressableListSchema,
    CompanyData: CompanyDataSchema,
    Contact: ContactSchema,
    ContactCompanies: ContactCompaniesSchema,
    ContactLocation: ContactLocationSchema,
    ContactNotes: ContactNotesSchema,
    ContactSocialProfiles: ContactSocialProfilesSchema,
    ContactSubscriptionTypes: ContactSubscriptionTypesSchema,
    ContactTags: ContactTagsSchema,
    ConvertVisitorRequest: ConvertVisitorRequestSchema,
    Error: ErrorSchema,
    MergeHistoryItem: MergeHistoryItemSchema,
    SocialProfile: SocialProfileSchema,
    UpdateVisitorRequest: UpdateVisitorRequestSchema,
    Visitor: VisitorSchema,
  })
  .get('/visitors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VisitorsModel.retrieveVisitorWithUserIdQuery,
    headers: VisitorsModel.retrieveVisitorWithUserIdHeaders,
    response: { 200: 'Visitor', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Visitors'],
      summary: 'Retrieve a visitor with User ID',
      description:
        'You can fetch the details of a single visitor.\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      operationId: 'retrieveVisitorWithUserId',
    },
  })
  .put('/visitors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VisitorsModel.updateVisitorHeaders,
    body: 'UpdateVisitorRequest',
    response: { 200: 'Visitor', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Visitors'],
      summary: 'Update a visitor',
      description:
        'Sending a PUT request to `/visitors` will result in an update of an existing Visitor.\n\n**Option 1.** You can update a visitor by passing in the `user_id` of the visitor in the Request body.\n\n**Option 2.** You can update a visitor by passing in the `id` of the visitor in the Request body.\n\nSending an `email` promotes the visitor to a lead. When that happens the response is a contact object with a `role` of `lead`, not a visitor object.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      operationId: 'updateVisitor',
    },
  })
  .post('/visitors/convert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VisitorsModel.convertVisitorHeaders,
    body: 'ConvertVisitorRequest',
    response: { 200: 'Contact', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Visitors'],
      summary: 'Convert a visitor',
      description:
        "You can merge a Visitor to a Contact of role type `lead` or `user`.\n\n> 📘 What happens upon a visitor being converted?\n>\n> If the User exists, then the Visitor will be merged into it, the Visitor deleted and the User returned. If the User does not exist, the Visitor will be converted to a User, with the User identifiers replacing it's Visitor identifiers.\n\nIdentify the visitor with `visitor.id` or `visitor.user_id`. The `user` object is required when `type` is `user`, and is not read when `type` is `lead`.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n",
      operationId: 'convertVisitor',
    },
  })
