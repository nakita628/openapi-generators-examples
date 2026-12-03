import { Hono } from 'hono'
import {
  getV1ContactGroupsHandler,
  postV1ContactGroupsHandler,
  getV1ContactGroupsBatchGetHandler,
  getV1OtherContactsHandler,
  getV1OtherContactsSearchHandler,
  postV1PeopleBatchCreateContactsHandler,
  postV1PeopleBatchDeleteContactsHandler,
  getV1PeopleBatchGetHandler,
  postV1PeopleBatchUpdateContactsHandler,
  postV1PeopleCreateContactHandler,
  getV1PeopleListDirectoryPeopleHandler,
  getV1PeopleSearchContactsHandler,
  getV1PeopleSearchDirectoryPeopleHandler,
  getV1ResourceNameHandler,
  putV1ResourceNameHandler,
  deleteV1ResourceNameHandler,
  getV1ResourceNameConnectionsHandler,
  postV1ResourceNameMembersModifyHandler,
  postV1ResourceNameCopyOtherContactToMyContactsGroupHandler,
  deleteV1ResourceNameDeleteContactHandler,
  deleteV1ResourceNameDeleteContactPhotoHandler,
  patchV1ResourceNameUpdateContactHandler,
  patchV1ResourceNameUpdateContactPhotoHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/contactGroups',
    getV1ContactGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/contactGroups',
    postV1ContactGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/contactGroups:batchGet',
    getV1ContactGroupsBatchGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/otherContacts',
    getV1OtherContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/otherContacts:search',
    getV1OtherContactsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/people:batchCreateContacts',
    postV1PeopleBatchCreateContactsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/people:batchDeleteContacts',
    postV1PeopleBatchDeleteContactsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/people:batchGet',
    getV1PeopleBatchGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/people:batchUpdateContacts',
    postV1PeopleBatchUpdateContactsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/people:createContact',
    postV1PeopleCreateContactHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/people:listDirectoryPeople',
    getV1PeopleListDirectoryPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/people:searchContacts',
    getV1PeopleSearchContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/people:searchDirectoryPeople',
    getV1PeopleSearchDirectoryPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resourceName',
    getV1ResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:resourceName',
    putV1ResourceNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:resourceName',
    deleteV1ResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resourceName/connections',
    getV1ResourceNameConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resourceName/members:modify',
    postV1ResourceNameMembersModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resourceName:copyOtherContactToMyContactsGroup',
    postV1ResourceNameCopyOtherContactToMyContactsGroupHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/:resourceName:deleteContact',
    deleteV1ResourceNameDeleteContactHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:resourceName:deleteContactPhoto',
    deleteV1ResourceNameDeleteContactPhotoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:resourceName:updateContact',
    patchV1ResourceNameUpdateContactHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:resourceName:updateContactPhoto',
    patchV1ResourceNameUpdateContactPhotoHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
