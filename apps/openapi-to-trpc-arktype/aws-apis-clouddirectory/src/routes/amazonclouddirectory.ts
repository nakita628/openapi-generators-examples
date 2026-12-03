import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddFacetToObjectResponseSchema,
  ApplySchemaResponseSchema,
  ArnSchema,
  AttachObjectResponseSchema,
  AttachPolicyResponseSchema,
  AttachToIndexResponseSchema,
  AttachTypedLinkResponseSchema,
  AttributeKeyAndValueSchema,
  AttributeKeySchema,
  AttributeNameAndValueListSchema,
  AttributeNameAndValueSchema,
  AttributeNameListSchema,
  AttributeNameSchema,
  BatchReadOperationSchema,
  BatchReadResponseSchema,
  BatchWriteOperationSchema,
  BatchWriteResponseSchema,
  CreateDirectoryResponseSchema,
  CreateFacetResponseSchema,
  CreateIndexResponseSchema,
  CreateObjectResponseSchema,
  CreateSchemaResponseSchema,
  CreateTypedLinkFacetResponseSchema,
  DeleteDirectoryResponseSchema,
  DeleteFacetResponseSchema,
  DeleteObjectResponseSchema,
  DeleteSchemaResponseSchema,
  DeleteTypedLinkFacetResponseSchema,
  DetachFromIndexResponseSchema,
  DetachObjectResponseSchema,
  DetachPolicyResponseSchema,
  DisableDirectoryResponseSchema,
  EnableDirectoryResponseSchema,
  FacetAttributeSchema,
  FacetAttributeUpdateSchema,
  FacetNameSchema,
  GetAppliedSchemaVersionResponseSchema,
  GetDirectoryResponseSchema,
  GetFacetResponseSchema,
  GetLinkAttributesResponseSchema,
  GetObjectAttributesResponseSchema,
  GetObjectInformationResponseSchema,
  GetSchemaAsJsonResponseSchema,
  GetTypedLinkFacetInformationResponseSchema,
  LinkAttributeUpdateSchema,
  ListAppliedSchemaArnsResponseSchema,
  ListAttachedIndicesResponseSchema,
  ListDevelopmentSchemaArnsResponseSchema,
  ListDirectoriesResponseSchema,
  ListFacetAttributesResponseSchema,
  ListFacetNamesResponseSchema,
  ListIncomingTypedLinksResponseSchema,
  ListIndexResponseSchema,
  ListManagedSchemaArnsResponseSchema,
  ListObjectAttributesResponseSchema,
  ListObjectChildrenResponseSchema,
  ListObjectParentPathsResponseSchema,
  ListObjectParentsResponseSchema,
  ListObjectPoliciesResponseSchema,
  ListOutgoingTypedLinksResponseSchema,
  ListPolicyAttachmentsResponseSchema,
  ListPublishedSchemaArnsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTypedLinkFacetAttributesResponseSchema,
  ListTypedLinkFacetNamesResponseSchema,
  LookupPolicyResponseSchema,
  ObjectAttributeRangeSchema,
  ObjectAttributeUpdateSchema,
  ObjectReferenceSchema,
  PublishSchemaResponseSchema,
  PutSchemaFromJsonResponseSchema,
  RemoveFacetFromObjectResponseSchema,
  SchemaFacetSchema,
  SelectorObjectReferenceSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TypedLinkAttributeDefinitionListSchema,
  TypedLinkAttributeRangeSchema,
  TypedLinkFacetAttributeUpdateSchema,
  TypedLinkNameSchema,
  TypedLinkSchemaAndFacetNameSchema,
  UntagResourceResponseSchema,
  UpdateFacetResponseSchema,
  UpdateLinkAttributesResponseSchema,
  UpdateObjectAttributesResponseSchema,
  UpdateSchemaResponseSchema,
  UpdateTypedLinkFacetResponseSchema,
  UpgradeAppliedSchemaResponseSchema,
  UpgradePublishedSchemaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amazonclouddirectoryRouter = t.router({
  putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartition: t.procedure
    .input(
      type({
        SchemaFacet: type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
            ),
          ),
          'FacetName?': type(FacetNameSchema).and(
            type('unknown').describe(
              'The name of the facet. If this value is set, SchemaArn must also be set.',
            ),
          ),
        }).describe('A facet.'),
        'ObjectAttributeList?': type(AttributeKeyAndValueSchema)
          .array()
          .describe('Attributes on the facet that you are adding to the object.'),
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(AddFacetToObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaApplyXAmzDataPartition: t.procedure
    .input(
      type({
        PublishedSchemaArn: type('string').describe(
          'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
        ),
      }),
    )
    .output(ApplySchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectAttachXAmzDataPartition: t.procedure
    .input(
      type({
        ParentReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        ChildReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        LinkName: type('string')
          .and(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The link name with which the child object is attached to the parent.'),
      }),
    )
    .output(AttachObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111PolicyAttachXAmzDataPartition: t.procedure
    .input(
      type({
        PolicyReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(AttachPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexAttachXAmzDataPartition: t.procedure
    .input(
      type({
        IndexReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        TargetReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(AttachToIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartition: t.procedure
    .input(
      type({
        SourceObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        TargetObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        TypedLinkFacet: type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
            ),
          ),
          'TypedLinkName?': type(TypedLinkNameSchema).and(
            type('unknown').describe('The unique name of the typed link facet.'),
          ),
        }).describe(
          'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        ),
        Attributes: type(AttributeNameAndValueSchema)
          .array()
          .describe('A set of attributes that are associated with the typed link.'),
      }),
    )
    .output(AttachTypedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111BatchreadXAmzDataPartition: t.procedure
    .input(
      type({
        Operations: type(BatchReadOperationSchema)
          .array()
          .describe('A list of operations that are part of the batch.'),
      }),
    )
    .output(BatchReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111BatchwriteXAmzDataPartition: t.procedure
    .input(
      type({
        Operations: type(BatchWriteOperationSchema)
          .array()
          .describe('A list of operations that are part of the batch.'),
      }),
    )
    .output(BatchWriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the <a>Directory</a>. Should be unique per account, per region.'),
      }),
    )
    .output(CreateDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetCreateXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the <a>Facet</a>, which is unique for a given schema.'),
        'Attributes?': type(FacetAttributeSchema)
          .array()
          .describe('The attributes that are associated with the <a>Facet</a>.'),
        'ObjectType?': type("'NODE' | 'LEAF_NODE' | 'POLICY' | 'INDEX'").describe(
          '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        ),
        'FacetStyle?': type("'STATIC' | 'DYNAMIC'").describe(
          'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        ),
      }),
    )
    .output(CreateFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexXAmzDataPartition: t.procedure
    .input(
      type({
        OrderedIndexedAttributeList: type(AttributeKeySchema)
          .array()
          .describe(
            'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
          ),
        IsUnique: type('boolean').describe(
          'Indicates whether the attribute that is being indexed has unique values or not.',
        ),
        'ParentReference?': type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'LinkName?': type('string')
          .and(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the link between the parent object and the index object.'),
      }),
    )
    .output(CreateIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectXAmzDataPartition: t.procedure
    .input(
      type({
        SchemaFacets: type(SchemaFacetSchema)
          .array()
          .describe(
            'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
          ),
        'ObjectAttributeList?': type(AttributeKeyAndValueSchema)
          .array()
          .describe(
            'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
          ),
        'ParentReference?': type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'LinkName?': type('string')
          .and(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of link that is used to attach this object to a parent.'),
      }),
    )
    .output(CreateObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaCreate: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'The name that is associated with the schema. This is unique to each account and in each region.',
          ),
      }),
    )
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartition: t.procedure
    .input(
      type({
        Facet: type({
          'Name?': type(TypedLinkNameSchema).and(
            type('unknown').describe('The unique name of the typed link facet.'),
          ),
          'Attributes?': type(TypedLinkAttributeDefinitionListSchema).and(
            type('unknown').describe(
              'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
            ),
          ),
          'IdentityAttributeOrder?': type(AttributeNameListSchema).and(
            type('unknown').describe(
              'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
            ),
          ),
        }).describe(
          'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
        ),
      }),
    )
    .output(CreateTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryXAmzDataPartition: t.procedure
    .output(DeleteDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetDeleteXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the facet to delete.'),
      }),
    )
    .output(DeleteFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(DeleteObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaXAmzDataPartition: t.procedure
    .output(DeleteSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .describe('The unique name of the typed link facet.'),
      }),
    )
    .output(DeleteTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexDetachXAmzDataPartition: t.procedure
    .input(
      type({
        IndexReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        TargetReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(DetachFromIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectDetachXAmzDataPartition: t.procedure
    .input(
      type({
        ParentReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        LinkName: type('string')
          .and(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The link name associated with the object that needs to be detached.'),
      }),
    )
    .output(DetachObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111PolicyDetachXAmzDataPartition: t.procedure
    .input(
      type({
        PolicyReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(DetachPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartition: t.procedure
    .input(
      type({
        TypedLinkSpecifier: type({
          'TypedLinkFacet?': type(TypedLinkSchemaAndFacetNameSchema).and(
            type('unknown').describe(
              'Identifies the typed link facet that is associated with the typed link.',
            ),
          ),
          'SourceObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the source object that the typed link will attach to.',
            ),
          ),
          'TargetObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the target object that the typed link will attach to.',
            ),
          ),
          'IdentityAttributeValues?': type(AttributeNameAndValueListSchema).and(
            type('unknown').describe('Identifies the attribute value to update.'),
          ),
        }).describe(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartition: t.procedure
    .output(DisableDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartition: t.procedure
    .output(EnableDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaGetappliedschema: t.procedure
    .input(type({ SchemaArn: type('string').describe('The ARN of the applied schema.') }))
    .output(GetAppliedSchemaVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111DirectoryGetXAmzDataPartition: t.procedure
    .output(GetDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the facet.'),
        'AttributeUpdates?': type(FacetAttributeUpdateSchema)
          .array()
          .describe(
            'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
          ),
        'ObjectType?': type("'NODE' | 'LEAF_NODE' | 'POLICY' | 'INDEX'").describe(
          'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        ),
      }),
    )
    .output(UpdateFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the facet to retrieve.'),
      }),
    )
    .output(GetFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartition: t.procedure
    .input(
      type({
        TypedLinkSpecifier: type({
          'TypedLinkFacet?': type(TypedLinkSchemaAndFacetNameSchema).and(
            type('unknown').describe(
              'Identifies the typed link facet that is associated with the typed link.',
            ),
          ),
          'SourceObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the source object that the typed link will attach to.',
            ),
          ),
          'TargetObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the target object that the typed link will attach to.',
            ),
          ),
          'IdentityAttributeValues?': type(AttributeNameAndValueListSchema).and(
            type('unknown').describe('Identifies the attribute value to update.'),
          ),
        }).describe(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
        AttributeNames: type(AttributeNameSchema)
          .array()
          .describe('A list of attribute names whose values will be retrieved.'),
        'ConsistencyLevel?': type("'SERIALIZABLE' | 'EVENTUAL'").describe(
          'The consistency level at which to retrieve the attributes on a typed link.',
        ),
      }),
    )
    .output(GetLinkAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        SchemaFacet: type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
            ),
          ),
          'FacetName?': type(FacetNameSchema).and(
            type('unknown').describe(
              'The name of the facet. If this value is set, SchemaArn must also be set.',
            ),
          ),
        }).describe('A facet.'),
        AttributeNames: type(AttributeNameSchema)
          .array()
          .describe('List of attribute names whose values will be retrieved.'),
      }),
    )
    .output(GetObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectInformationXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(GetObjectInformationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaJsonXAmzDataPartition: t.procedure
    .input(type({ Document: type('string').describe('The replacement JSON schema.') }))
    .output(PutSchemaFromJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaJsonXAmzDataPartition: t.procedure
    .output(GetSchemaAsJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .describe('The unique name of the typed link facet.'),
      }),
    )
    .output(GetTypedLinkFacetInformationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaApplied: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DirectoryArn: type('string').describe('The ARN of the directory you are listing.'),
        'SchemaArn?': type('string').describe(
          'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      }),
    )
    .output(ListAppliedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        TargetReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListAttachedIndicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaDevelopment: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDevelopmentSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111DirectoryList: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'state?': type("'ENABLED' | 'DISABLED' | 'DELETED'").describe(
          'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        ),
      }),
    )
    .output(ListDirectoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetAttributesXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the facet whose attributes will be retrieved.'),
      }),
    )
    .output(ListFacetAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetListXAmzDataPartition: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFacetNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'FilterAttributeRanges?': type(TypedLinkAttributeRangeSchema)
          .array()
          .describe(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        'FilterTypedLink?': type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
            ),
          ),
          'TypedLinkName?': type(TypedLinkNameSchema).and(
            type('unknown').describe('The unique name of the typed link facet.'),
          ),
        }).describe(
          'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        ),
        'NextToken?': type('string').describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1').describe(
          'The maximum number of results to retrieve.',
        ),
        'ConsistencyLevel?': type("'SERIALIZABLE' | 'EVENTUAL'").describe(
          'The consistency level to execute the request at.',
        ),
      }),
    )
    .output(ListIncomingTypedLinksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111IndexTargetsXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'RangesOnIndexedValues?': type(ObjectAttributeRangeSchema)
          .array()
          .describe('Specifies the ranges of indexed values that you want to query.'),
        IndexReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaManaged: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SchemaArn?': type('string').describe(
          'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        ),
      }),
    )
    .output(ListManagedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'FacetFilter?': type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
            ),
          ),
          'FacetName?': type(FacetNameSchema).and(
            type('unknown').describe(
              'The name of the facet. If this value is set, SchemaArn must also be set.',
            ),
          ),
        }).describe('A facet.'),
      }),
    )
    .output(ListObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListObjectChildrenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListObjectParentPathsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectParentXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'IncludeAllLinksToEachParent?': type('boolean').describe(
          'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        ),
      }),
    )
    .output(ListObjectParentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListObjectPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        'FilterAttributeRanges?': type(TypedLinkAttributeRangeSchema)
          .array()
          .describe(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        'FilterTypedLink?': type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
            ),
          ),
          'TypedLinkName?': type(TypedLinkNameSchema).and(
            type('unknown').describe('The unique name of the typed link facet.'),
          ),
        }).describe(
          'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        ),
        'NextToken?': type('string').describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1').describe(
          'The maximum number of results to retrieve.',
        ),
        'ConsistencyLevel?': type("'SERIALIZABLE' | 'EVENTUAL'").describe(
          'The consistency level to execute the request at.',
        ),
      }),
    )
    .output(ListOutgoingTypedLinksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PolicyReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(ListPolicyAttachmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaPublished: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SchemaArn?': type('string').describe(
          'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      }),
    )
    .output(ListPublishedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111Tags: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type('string').describe(
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .describe('The unique name of the typed link facet.'),
      }),
    )
    .output(ListTypedLinkFacetAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartition: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListTypedLinkFacetNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111PolicyLookupXAmzDataPartition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(LookupPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaPublishXAmzDataPartition: t.procedure
    .input(
      type({
        Version: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
          ),
        'MinorVersion?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
          ),
        'Name?': type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
          ),
      }),
    )
    .output(PublishSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartition: t.procedure
    .input(
      type({
        SchemaFacet: type({
          'SchemaArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
            ),
          ),
          'FacetName?': type(FacetNameSchema).and(
            type('unknown').describe(
              'The name of the facet. If this value is set, SchemaArn must also be set.',
            ),
          ),
        }).describe('A facet.'),
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
      }),
    )
    .output(RemoveFacetFromObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TagsAdd: t.procedure
    .input(
      type({
        ResourceArn: type('string').describe(
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        ),
        Tags: type(TagSchema).array().describe('A list of tag key-value pairs.'),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TagsRemove: t.procedure
    .input(
      type({
        ResourceArn: type('string').describe(
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        ),
        TagKeys: type(TagKeySchema)
          .array()
          .describe('Keys of the tag that need to be removed from the resource.'),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartition: t.procedure
    .input(
      type({
        TypedLinkSpecifier: type({
          'TypedLinkFacet?': type(TypedLinkSchemaAndFacetNameSchema).and(
            type('unknown').describe(
              'Identifies the typed link facet that is associated with the typed link.',
            ),
          ),
          'SourceObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the source object that the typed link will attach to.',
            ),
          ),
          'TargetObjectReference?': type(ObjectReferenceSchema).and(
            type('unknown').describe(
              'Identifies the target object that the typed link will attach to.',
            ),
          ),
          'IdentityAttributeValues?': type(AttributeNameAndValueListSchema).and(
            type('unknown').describe('Identifies the attribute value to update.'),
          ),
        }).describe(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
        AttributeUpdates: type(LinkAttributeUpdateSchema)
          .array()
          .describe('The attributes update structure.'),
      }),
    )
    .output(UpdateLinkAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartition: t.procedure
    .input(
      type({
        ObjectReference: type({
          'Selector?': type(SelectorObjectReferenceSchema).and(
            type('unknown').describe(
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
            ),
          ),
        }).describe('The reference that identifies an object.'),
        AttributeUpdates: type(ObjectAttributeUpdateSchema)
          .array()
          .describe('The attributes update structure.'),
      }),
    )
    .output(UpdateObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The name of the schema.'),
      }),
    )
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartition: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .describe('The unique name of the typed link facet.'),
        AttributeUpdates: type(TypedLinkFacetAttributeUpdateSchema)
          .array()
          .describe('Attributes update structure.'),
        IdentityAttributeOrder: type(AttributeNameSchema)
          .array()
          .describe(
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
      }),
    )
    .output(UpdateTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpgradeapplied: t.procedure
    .input(
      type({
        PublishedSchemaArn: type('string').describe(
          'The revision of the published schema to upgrade the directory to.',
        ),
        DirectoryArn: type('string').describe(
          'The ARN for the directory to which the upgraded schema will be applied.',
        ),
        'DryRun?': type('boolean').describe(
          'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        ),
      }),
    )
    .output(UpgradeAppliedSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpgradepublished: t.procedure
    .input(
      type({
        DevelopmentSchemaArn: type('string').describe(
          'The ARN of the development schema with the changes used for the upgrade.',
        ),
        PublishedSchemaArn: type('string').describe(
          'The ARN of the published schema to be upgraded.',
        ),
        MinorVersion: type('string')
          .and(/^[a-zA-Z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
          ),
        'DryRun?': type('boolean').describe(
          'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        ),
      }),
    )
    .output(UpgradePublishedSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
