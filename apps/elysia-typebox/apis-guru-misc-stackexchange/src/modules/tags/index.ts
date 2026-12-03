import { Elysia, t } from 'elysia'
import { TagsModel } from './model'

export const tags = new Elysia()
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the tags found on a site.\n \nThe inname parameter lets a consumer filter down to tags that contain a certain substring. For example, inname=own would return both "download" and "owner" amongst others.\n \nThis method returns a list of tags.\n \nThe sorts accepted by this method operate on the follow fields of the tag object:\n - popular - count\n - activity - the creation_date of the last question asked with the tag\n - name - name\n  popular is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n',
      operationId: 'getTags',
    },
  })
  .get('/tags/moderator-only', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsModeratorOnlyQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the tags found on a site that only moderators can use.\n \nThe inname parameter lets a consumer filter down to tags that contain a certain substring. For example, inname=own would return both "download" and "owner" amongst others.\n \nThis method returns a list of tags.\n \nThe sorts accepted by this method operate on the follow fields of the tag object:\n - popular - count\n - activity - the creation_date of the last question asked with the tag\n - name - name\n  popular is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n',
      operationId: 'getTagsModeratorOnly',
    },
  })
  .get('/tags/required', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsRequiredQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the tags found on a site that fulfill required tag constraints on questions.\n \nThe inname parameter lets a consumer filter down to tags that contain a certain substring. For example, inname=own would return both "download" and "owner" amongst others.\n \nThis method returns a list of tags.\n \nThe sorts accepted by this method operate on the follow fields of the tag object:\n - popular - count\n - activity - the creation_date of the last question asked with the tag\n - name - name\n  popular is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n',
      operationId: 'getTagsRequired',
    },
  })
  .get('/tags/synonyms', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsSynonymsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns all tag synonyms found a site.\n \nWhen searching for synonyms of specific tags, it is better to use /tags/{tags}/synonyms over this method.\n \nThe sorts accepted by this method operate on the follow fields of the tag_synonym object:\n - creation - creation_date\n - applied - applied_count\n - activity - last_applied_date\n  creation is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of tag_synonyms.\n',
      operationId: 'getTagsSynonyms',
    },
  })
  .get('/tags/:tags/faq', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsFaqParams,
    query: TagsModel.getTagsByTagsFaqQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the frequently asked questions for the given set of tags in {tags}.\n \nFor a question to be returned, it must have all the tags in {tags} and be considered "frequently asked". The exact algorithm for determining whether a question is considered a FAQ is subject to change at any time.\n \n{tags} can contain up to 5 individual tags per request.\n \nThis method returns a list of questions.\n',
      operationId: 'getTagsByTagsFaq',
    },
  })
  .get('/tags/:tags/info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsInfoParams,
    query: TagsModel.getTagsByTagsInfoQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns tag objects representing the tags in {tags} found on the site.\n \nThis method diverges from the standard naming patterns to avoid to conflicting with existing methods, due to the free form nature of tag names.\n \nThis method returns a list of tags.\n \nThe sorts accepted by this method operate on the follow fields of the tag object:\n - popular - count\n - activity - the creation_date of the last question asked with the tag\n - name - name\n  popular is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n',
      operationId: 'getTagsByTagsInfo',
    },
  })
  .get('/tags/:tags/related', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsRelatedParams,
    query: TagsModel.getTagsByTagsRelatedQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the tags that are most related to those in {tags}.\n \nIncluding multiple tags in {tags} is equivalent to asking for "tags related to tag #1 and tag #2" not "tags related to tag #1 or tag #2".\n \ncount on tag objects returned is the number of question with that tag that also share all those in {tags}.\n \n{tags} can contain up to 4 individual tags per request.\n \nThis method returns a list of tags.\n',
      operationId: 'getTagsByTagsRelated',
    },
  })
  .get('/tags/:tags/synonyms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsSynonymsParams,
    query: TagsModel.getTagsByTagsSynonymsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Gets all the synonyms that point to the tags identified in {tags}. If you're looking to discover all the tag synonyms on a site, use the /tags/synonyms methods instead of call this method on all tags.\n \n{tags} can contain up to 20 individual tags per request.\n \nThe sorts accepted by this method operate on the follow fields of the tag_synonym object:\n - creation - creation_date\n - applied - applied_count\n - activity - last_applied_date\n  creation is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of tag synonyms.\n",
      operationId: 'getTagsByTagsSynonyms',
    },
  })
  .get('/tags/:tags/wikis', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsWikisParams,
    query: TagsModel.getTagsByTagsWikisQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the wikis that go with the given set of tags in {tags}.\n \nBe aware that not all tags have wikis.\n \n{tags} can contain up to 20 individual tags per request.\n \nThis method returns a list of tag wikis.\n',
      operationId: 'getTagsByTagsWikis',
    },
  })
  .get('/tags/:tags/top-answerers/:period', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsTopAnswerersByPeriodParams,
    query: TagsModel.getTagsByTagsTopAnswerersByPeriodQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the top 30 answerers active in a single tag, of either all-time or the last 30 days.\n \nThis is a view onto the data presented on the tag info page on the sites.\n \nThis method returns a list of tag score objects.\n',
      operationId: 'getTagsByTagsTopAnswerersByPeriod',
    },
  })
  .get('/tags/:tags/top-askers/:period', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagsTopAskersByPeriodParams,
    query: TagsModel.getTagsByTagsTopAskersByPeriodQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns the top 30 askers active in a single tag, of either all-time or the last 30 days.\n \nThis is a view onto the data presented on the tag info page on the sites.\n \nThis method returns a list of tag score objects.\n',
      operationId: 'getTagsByTagsTopAskersByPeriod',
    },
  })
