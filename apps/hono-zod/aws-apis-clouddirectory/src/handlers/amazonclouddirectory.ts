import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ArnSchema,
  FacetNameSchema,
  AttributeKeyAndValueSchema,
  SelectorObjectReferenceSchema,
  TypedLinkNameSchema,
  AttributeNameAndValueSchema,
  BatchReadOperationSchema,
  BatchWriteOperationSchema,
  FacetAttributeSchema,
  AttributeKeySchema,
  SchemaFacetSchema,
  TypedLinkAttributeDefinitionListSchema,
  AttributeNameListSchema,
  TypedLinkSchemaAndFacetNameSchema,
  ObjectReferenceSchema,
  AttributeNameAndValueListSchema,
  AttributeNameSchema,
  TypedLinkAttributeRangeSchema,
  ObjectAttributeRangeSchema,
  TagSchema,
  TagKeySchema,
  FacetAttributeUpdateSchema,
  LinkAttributeUpdateSchema,
  ObjectAttributeUpdateSchema,
  TypedLinkFacetAttributeUpdateSchema,
} from '../components'

export const amazonclouddirectoryHandler = new Hono()
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SchemaFacet: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
              )
              .exactOptional(),
            FacetName: z
              .intersection(
                FacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A facet.' }),
        ObjectAttributeList: z
          .array(AttributeKeyAndValueSchema)
          .meta({ description: 'Attributes on the facet that you are adding to the object.' })
          .exactOptional(),
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PublishedSchemaArn: z
          .string()
          .meta({
            description:
              'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ParentReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        ChildReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        LinkName: z
          .string()
          .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .min(1)
          .max(64)
          .meta({
            description: 'The link name with which the child object is attached to the parent.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PolicyReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        IndexReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        TargetReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SourceObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        TargetObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        TypedLinkFacet: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
              )
              .exactOptional(),
            TypedLinkName: z
              .intersection(
                TypedLinkNameSchema,
                z.any().meta({ description: 'The unique name of the typed link facet.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          }),
        Attributes: z
          .array(AttributeNameAndValueSchema)
          .meta({ description: 'A set of attributes that are associated with the typed link.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Operations: z
          .array(BatchReadOperationSchema)
          .meta({ description: 'A list of operations that are part of the batch.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Operations: z
          .array(BatchWriteOperationSchema)
          .meta({ description: 'A list of operations that are part of the batch.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The name of the <a>Directory</a>. Should be unique per account, per region.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({
            description: 'The name of the <a>Facet</a>, which is unique for a given schema.',
          }),
        Attributes: z
          .array(FacetAttributeSchema)
          .meta({ description: 'The attributes that are associated with the <a>Facet</a>.' })
          .exactOptional(),
        ObjectType: z
          .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
          .meta({
            description:
              '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
          })
          .exactOptional(),
        FacetStyle: z
          .enum(['STATIC', 'DYNAMIC'])
          .meta({
            description:
              'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        OrderedIndexedAttributeList: z
          .array(AttributeKeySchema)
          .meta({
            description:
              'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
          }),
        IsUnique: z
          .boolean()
          .meta({
            description:
              'Indicates whether the attribute that is being indexed has unique values or not.',
          }),
        ParentReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' })
          .exactOptional(),
        LinkName: z
          .string()
          .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .min(1)
          .max(64)
          .meta({
            description: 'The name of the link between the parent object and the index object.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SchemaFacets: z
          .array(SchemaFacetSchema)
          .meta({
            description:
              'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
          }),
        ObjectAttributeList: z
          .array(AttributeKeyAndValueSchema)
          .meta({
            description:
              'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
          })
          .exactOptional(),
        ParentReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' })
          .exactOptional(),
        LinkName: z
          .string()
          .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of link that is used to attach this object to a parent.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/create',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(32)
          .meta({
            description:
              'The name that is associated with the schema. This is unique to each account and in each region.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Facet: z
          .object({
            Name: z
              .intersection(
                TypedLinkNameSchema,
                z.any().meta({ description: 'The unique name of the typed link facet.' }),
              )
              .exactOptional(),
            Attributes: z
              .intersection(
                TypedLinkAttributeDefinitionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                  }),
              )
              .exactOptional(),
            IdentityAttributeOrder: z
              .intersection(
                AttributeNameListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the facet to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .meta({ description: 'The unique name of the typed link facet.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        IndexReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        TargetReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ParentReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        LinkName: z
          .string()
          .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
          .min(1)
          .max(64)
          .meta({
            description: 'The link name associated with the object that needs to be detached.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PolicyReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TypedLinkSpecifier: z
          .object({
            TypedLinkFacet: z
              .intersection(
                TypedLinkSchemaAndFacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
              )
              .exactOptional(),
            SourceObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            TargetObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            IdentityAttributeValues: z
              .intersection(
                AttributeNameAndValueListSchema,
                z.any().meta({ description: 'Identifies the attribute value to update.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ SchemaArn: z.string().meta({ description: 'The ARN of the applied schema.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the facet.' }),
        AttributeUpdates: z
          .array(FacetAttributeUpdateSchema)
          .meta({
            description:
              'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
          })
          .exactOptional(),
        ObjectType: z
          .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
          .meta({
            description:
              'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the facet to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TypedLinkSpecifier: z
          .object({
            TypedLinkFacet: z
              .intersection(
                TypedLinkSchemaAndFacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
              )
              .exactOptional(),
            SourceObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            TargetObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            IdentityAttributeValues: z
              .intersection(
                AttributeNameAndValueListSchema,
                z.any().meta({ description: 'Identifies the attribute value to update.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          }),
        AttributeNames: z
          .array(AttributeNameSchema)
          .meta({ description: 'A list of attribute names whose values will be retrieved.' }),
        ConsistencyLevel: z
          .enum(['SERIALIZABLE', 'EVENTUAL'])
          .meta({
            description:
              'The consistency level at which to retrieve the attributes on a typed link.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        SchemaFacet: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
              )
              .exactOptional(),
            FacetName: z
              .intersection(
                FacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A facet.' }),
        AttributeNames: z
          .array(AttributeNameSchema)
          .meta({ description: 'List of attribute names whose values will be retrieved.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({ Document: z.string().meta({ description: 'The replacement JSON schema.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .meta({ description: 'The unique name of the typed link facet.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/applied',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DirectoryArn: z.string().meta({ description: 'The ARN of the directory you are listing.' }),
        SchemaArn: z
          .string()
          .meta({
            description:
              'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TargetReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/development',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/list',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
        state: z
          .enum(['ENABLED', 'DISABLED', 'DELETED'])
          .meta({
            description:
              'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the facet whose attributes will be retrieved.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        FilterAttributeRanges: z
          .array(TypedLinkAttributeRangeSchema)
          .meta({
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          })
          .exactOptional(),
        FilterTypedLink: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
              )
              .exactOptional(),
            TypedLinkName: z
              .intersection(
                TypedLinkNameSchema,
                z.any().meta({ description: 'The unique name of the typed link facet.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
        ConsistencyLevel: z
          .enum(['SERIALIZABLE', 'EVENTUAL'])
          .meta({ description: 'The consistency level to execute the request at.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        RangesOnIndexedValues: z
          .array(ObjectAttributeRangeSchema)
          .meta({ description: 'Specifies the ranges of indexed values that you want to query.' })
          .exactOptional(),
        IndexReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/managed',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SchemaArn: z
          .string()
          .meta({
            description:
              'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
        FacetFilter: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
              )
              .exactOptional(),
            FacetName: z
              .intersection(
                FacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A facet.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
        IncludeAllLinksToEachParent: z
          .boolean()
          .meta({
            description:
              'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        FilterAttributeRanges: z
          .array(TypedLinkAttributeRangeSchema)
          .meta({
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          })
          .exactOptional(),
        FilterTypedLink: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
              )
              .exactOptional(),
            TypedLinkName: z
              .intersection(
                TypedLinkNameSchema,
                z.any().meta({ description: 'The unique name of the typed link facet.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
        ConsistencyLevel: z
          .enum(['SERIALIZABLE', 'EVENTUAL'])
          .meta({ description: 'The consistency level to execute the request at.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
        'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PolicyReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/published',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SchemaArn: z
          .string()
          .meta({
            description:
              'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
          })
          .exactOptional(),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/tags',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
        NextToken: z
          .string()
          .meta({
            description:
              'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(50)
          .meta({
            description:
              'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .meta({ description: 'The unique name of the typed link facet.' }),
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({ description: 'The maximum number of results to retrieve.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        NextToken: z
          .string()
          .meta({ description: 'The token to request the next page of results.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Version: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(10)
          .meta({
            description:
              'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
          }),
        MinorVersion: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(10)
          .meta({
            description:
              'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
          })
          .exactOptional(),
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(32)
          .meta({
            description:
              'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SchemaFacet: z
          .object({
            SchemaArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
              )
              .exactOptional(),
            FacetName: z
              .intersection(
                FacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A facet.' }),
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/add',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
        Tags: z.array(TagSchema).meta({ description: 'A list of tag key-value pairs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/remove',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
        TagKeys: z
          .array(TagKeySchema)
          .meta({ description: 'Keys of the tag that need to be removed from the resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TypedLinkSpecifier: z
          .object({
            TypedLinkFacet: z
              .intersection(
                TypedLinkSchemaAndFacetNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
              )
              .exactOptional(),
            SourceObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            TargetObjectReference: z
              .intersection(
                ObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
              )
              .exactOptional(),
            IdentityAttributeValues: z
              .intersection(
                AttributeNameAndValueListSchema,
                z.any().meta({ description: 'Identifies the attribute value to update.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          }),
        AttributeUpdates: z
          .array(LinkAttributeUpdateSchema)
          .meta({ description: 'The attributes update structure.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ObjectReference: z
          .object({
            Selector: z
              .intersection(
                SelectorObjectReferenceSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The reference that identifies an object.' }),
        AttributeUpdates: z
          .array(ObjectAttributeUpdateSchema)
          .meta({ description: 'The attributes update structure.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(32)
          .meta({ description: 'The name of the schema.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-data-partition': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .meta({ description: 'The unique name of the typed link facet.' }),
        AttributeUpdates: z
          .array(TypedLinkFacetAttributeUpdateSchema)
          .meta({ description: 'Attributes update structure.' }),
        IdentityAttributeOrder: z
          .array(AttributeNameSchema)
          .meta({
            description:
              'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        PublishedSchemaArn: z
          .string()
          .meta({
            description: 'The revision of the published schema to upgrade the directory to.',
          }),
        DirectoryArn: z
          .string()
          .meta({
            description: 'The ARN for the directory to which the upgraded schema will be applied.',
          }),
        DryRun: z
          .boolean()
          .meta({
            description:
              'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DevelopmentSchemaArn: z
          .string()
          .meta({
            description: 'The ARN of the development schema with the changes used for the upgrade.',
          }),
        PublishedSchemaArn: z
          .string()
          .meta({ description: 'The ARN of the published schema to be upgraded.' }),
        MinorVersion: z
          .string()
          .regex(/^[a-zA-Z0-9._-]*$/)
          .min(1)
          .max(10)
          .meta({
            description:
              'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
          }),
        DryRun: z
          .boolean()
          .meta({
            description:
              'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
