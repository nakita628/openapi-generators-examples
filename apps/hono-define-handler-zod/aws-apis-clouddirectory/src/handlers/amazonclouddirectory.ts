import { Hono } from 'hono'
import {
  putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111IndexAttachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111BatchreadXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111BatchwriteXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111FacetCreateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111IndexXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaCreateHandler,
  putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111DirectoryXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111IndexDetachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaGetappliedschemaHandler,
  postAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111FacetXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111FacetXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaAppliedHandler,
  postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaDevelopmentHandler,
  postAmazonclouddirectory20170111DirectoryListHandler,
  postAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111FacetListXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaManagedHandler,
  postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectParentXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111SchemaPublishedHandler,
  postAmazonclouddirectory20170111TagsHandler,
  postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionHandler,
  postAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111TagsAddHandler,
  putAmazonclouddirectory20170111TagsRemoveHandler,
  postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionHandler,
  putAmazonclouddirectory20170111SchemaUpgradeappliedHandler,
  putAmazonclouddirectory20170111SchemaUpgradepublishedHandler,
} from '../routes'

export const amazonclouddirectoryHandler = new Hono()
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    putAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    putAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    putAmazonclouddirectory20170111IndexAttachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    postAmazonclouddirectory20170111BatchreadXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    putAmazonclouddirectory20170111BatchwriteXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    putAmazonclouddirectory20170111FacetCreateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    putAmazonclouddirectory20170111IndexXAmzDataPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/create',
    putAmazonclouddirectory20170111SchemaCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    putAmazonclouddirectory20170111DirectoryXAmzDataPartitionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    putAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    putAmazonclouddirectory20170111SchemaXAmzDataPartitionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    putAmazonclouddirectory20170111IndexDetachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    putAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    postAmazonclouddirectory20170111SchemaGetappliedschemaHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    postAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    putAmazonclouddirectory20170111FacetXAmzDataPartitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    postAmazonclouddirectory20170111FacetXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    putAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    postAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/applied',
    postAmazonclouddirectory20170111SchemaAppliedHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/development',
    postAmazonclouddirectory20170111SchemaDevelopmentHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/list',
    postAmazonclouddirectory20170111DirectoryListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    postAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    postAmazonclouddirectory20170111FacetListXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    postAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/managed',
    postAmazonclouddirectory20170111SchemaManagedHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectParentXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/published',
    postAmazonclouddirectory20170111SchemaPublishedHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/tags',
    postAmazonclouddirectory20170111TagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    postAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    putAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/add',
    putAmazonclouddirectory20170111TagsAddHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/remove',
    putAmazonclouddirectory20170111TagsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    putAmazonclouddirectory20170111SchemaUpgradeappliedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    putAmazonclouddirectory20170111SchemaUpgradepublishedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
