import { Hono } from 'hono'
import {
  getActionOrganizationActivityListHandler,
  getActionOrganizationActivityListHtmlHandler,
  getActionOrganizationAutocompleteHandler,
  getActionOrganizationFollowerCountHandler,
  getActionOrganizationFollowerListHandler,
  getActionOrganizationListHandler,
  getActionOrganizationListForUserHandler,
  getActionOrganizationRevisionListHandler,
  getActionOrganizationShowHandler,
  getActionPackageActivityListHandler,
  getActionPackageActivityListHtmlHandler,
  getActionPackageAutocompleteHandler,
  getActionPackageListHandler,
  getActionPackageRelationshipsListHandler,
  getActionPackageRevisionListHandler,
  getActionPackageSearchHandler,
  getActionPackageShowHandler,
  getActionRelatedListHandler,
  getActionResourceSearchHandler,
  getActionResourceShowHandler,
  getActionStatusShowHandler,
  getActionTagListHandler,
} from '../routes'

export const actionHandler = new Hono()
  .get(
    '/action/organization_activity_list',
    getActionOrganizationActivityListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_activity_list_html',
    getActionOrganizationActivityListHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_autocomplete',
    getActionOrganizationAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_follower_count',
    getActionOrganizationFollowerCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_follower_list',
    getActionOrganizationFollowerListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_list',
    getActionOrganizationListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_list_for_user',
    getActionOrganizationListForUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_revision_list',
    getActionOrganizationRevisionListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/organization_show',
    getActionOrganizationShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_activity_list',
    getActionPackageActivityListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_activity_list_html',
    getActionPackageActivityListHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_autocomplete',
    getActionPackageAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_list',
    getActionPackageListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_relationships_list',
    getActionPackageRelationshipsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_revision_list',
    getActionPackageRevisionListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_search',
    getActionPackageSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/package_show',
    getActionPackageShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/related_list',
    getActionRelatedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/resource_search',
    getActionResourceSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/resource_show',
    getActionResourceShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/status_show',
    getActionStatusShowHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action/tag_list',
    getActionTagListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
