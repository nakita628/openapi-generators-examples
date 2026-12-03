import { Elysia } from 'elysia'
import {
  BoardSchema,
  CardSchema,
  CardAgingSchema,
  ChecklistSchema,
  ColorSchema,
  ImageDescriptorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PrefsSchema,
  TrelloIDSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    Board: BoardSchema,
    Card: CardSchema,
    CardAging: CardAgingSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    Prefs: PrefsSchema,
    TrelloID: TrelloIDSchema,
  })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchQuery,
    response: { 200: SearchModel.getSearchResponse200 },
    detail: {
      tags: [],
      summary: 'Search Trello',
      description: "Find what you're looking for in Trello",
      operationId: 'get-search',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/search/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchMembersQuery,
    response: { 200: SearchModel.getSearchMembersResponse200 },
    detail: {
      tags: [],
      summary: 'Search for Members',
      description: 'Search for Trello members.',
      operationId: 'get-search-members',
      security: [{ OAuth2: [] }],
    },
  })
