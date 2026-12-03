import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SchemaFacet: Type.Object(
          {
            SchemaArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
              ]),
            ),
            FacetName: Type.Optional(
              Type.Intersect([
                FacetNameSchema,
                Type.Any({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
              ]),
            ),
          },
          { description: 'A facet.' },
        ),
        ObjectAttributeList: Type.Optional(
          Type.Array(AttributeKeyAndValueSchema, {
            description: 'Attributes on the facet that you are adding to the object.',
          }),
        ),
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PublishedSchemaArn: Type.String({
          description:
            'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ParentReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        ChildReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        LinkName: Type.String({
          pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
          minLength: 1,
          maxLength: 64,
          description: 'The link name with which the child object is attached to the parent.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PolicyReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        IndexReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        TargetReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SourceObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        TargetObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        TypedLinkFacet: Type.Object(
          {
            SchemaArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
              ]),
            ),
            TypedLinkName: Type.Optional(
              Type.Intersect([
                TypedLinkNameSchema,
                Type.Any({ description: 'The unique name of the typed link facet.' }),
              ]),
            ),
          },
          {
            description:
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          },
        ),
        Attributes: Type.Array(AttributeNameAndValueSchema, {
          description: 'A set of attributes that are associated with the typed link.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Operations: Type.Array(BatchReadOperationSchema, {
          description: 'A list of operations that are part of the batch.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Operations: Type.Array(BatchWriteOperationSchema, {
          description: 'A list of operations that are part of the batch.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description:
            'The name of the <a>Directory</a>. Should be unique per account, per region.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the <a>Facet</a>, which is unique for a given schema.',
        }),
        Attributes: Type.Optional(
          Type.Array(FacetAttributeSchema, {
            description: 'The attributes that are associated with the <a>Facet</a>.',
          }),
        ),
        ObjectType: Type.Optional(
          Type.Union(
            [
              Type.Literal('NODE'),
              Type.Literal('LEAF_NODE'),
              Type.Literal('POLICY'),
              Type.Literal('INDEX'),
            ],
            {
              description:
                '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
            },
          ),
        ),
        FacetStyle: Type.Optional(
          Type.Union([Type.Literal('STATIC'), Type.Literal('DYNAMIC')], {
            description:
              'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        OrderedIndexedAttributeList: Type.Array(AttributeKeySchema, {
          description:
            'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
        }),
        IsUnique: Type.Boolean({
          description:
            'Indicates whether the attribute that is being indexed has unique values or not.',
        }),
        ParentReference: Type.Optional(
          Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        ),
        LinkName: Type.Optional(
          Type.String({
            pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the link between the parent object and the index object.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SchemaFacets: Type.Array(SchemaFacetSchema, {
          description:
            'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
        }),
        ObjectAttributeList: Type.Optional(
          Type.Array(AttributeKeyAndValueSchema, {
            description:
              'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
          }),
        ),
        ParentReference: Type.Optional(
          Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        ),
        LinkName: Type.Optional(
          Type.String({
            pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
            minLength: 1,
            maxLength: 64,
            description: 'The name of link that is used to attach this object to a parent.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/create',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 32,
          description:
            'The name that is associated with the schema. This is unique to each account and in each region.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Facet: Type.Object(
          {
            Name: Type.Optional(
              Type.Intersect([
                TypedLinkNameSchema,
                Type.Any({ description: 'The unique name of the typed link facet.' }),
              ]),
            ),
            Attributes: Type.Optional(
              Type.Intersect([
                TypedLinkAttributeDefinitionListSchema,
                Type.Any({
                  description:
                    'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                }),
              ]),
            ),
            IdentityAttributeOrder: Type.Optional(
              Type.Intersect([
                AttributeNameListSchema,
                Type.Any({
                  description:
                    'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                }),
              ]),
            ),
          },
          {
            description:
              'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the facet to delete.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          description: 'The unique name of the typed link facet.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        IndexReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        TargetReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ParentReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        LinkName: Type.String({
          pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
          minLength: 1,
          maxLength: 64,
          description: 'The link name associated with the object that needs to be detached.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PolicyReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TypedLinkSpecifier: Type.Object(
          {
            TypedLinkFacet: Type.Optional(
              Type.Intersect([
                TypedLinkSchemaAndFacetNameSchema,
                Type.Any({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
              ]),
            ),
            SourceObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
              ]),
            ),
            TargetObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
              ]),
            ),
            IdentityAttributeValues: Type.Optional(
              Type.Intersect([
                AttributeNameAndValueListSchema,
                Type.Any({ description: 'Identifies the attribute value to update.' }),
              ]),
            ),
          },
          {
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ SchemaArn: Type.String({ description: 'The ARN of the applied schema.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the facet.',
        }),
        AttributeUpdates: Type.Optional(
          Type.Array(FacetAttributeUpdateSchema, {
            description:
              'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
          }),
        ),
        ObjectType: Type.Optional(
          Type.Union(
            [
              Type.Literal('NODE'),
              Type.Literal('LEAF_NODE'),
              Type.Literal('POLICY'),
              Type.Literal('INDEX'),
            ],
            {
              description:
                'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the facet to retrieve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TypedLinkSpecifier: Type.Object(
          {
            TypedLinkFacet: Type.Optional(
              Type.Intersect([
                TypedLinkSchemaAndFacetNameSchema,
                Type.Any({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
              ]),
            ),
            SourceObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
              ]),
            ),
            TargetObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
              ]),
            ),
            IdentityAttributeValues: Type.Optional(
              Type.Intersect([
                AttributeNameAndValueListSchema,
                Type.Any({ description: 'Identifies the attribute value to update.' }),
              ]),
            ),
          },
          {
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          },
        ),
        AttributeNames: Type.Array(AttributeNameSchema, {
          description: 'A list of attribute names whose values will be retrieved.',
        }),
        ConsistencyLevel: Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
            description:
              'The consistency level at which to retrieve the attributes on a typed link.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        SchemaFacet: Type.Object(
          {
            SchemaArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
              ]),
            ),
            FacetName: Type.Optional(
              Type.Intersect([
                FacetNameSchema,
                Type.Any({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
              ]),
            ),
          },
          { description: 'A facet.' },
        ),
        AttributeNames: Type.Array(AttributeNameSchema, {
          description: 'List of attribute names whose values will be retrieved.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ Document: Type.String({ description: 'The replacement JSON schema.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          description: 'The unique name of the typed link facet.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/applied',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DirectoryArn: Type.String({ description: 'The ARN of the directory you are listing.' }),
        SchemaArn: Type.Optional(
          Type.String({
            description:
              'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TargetReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/development',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/list',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
        state: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('DELETED')], {
            description:
              'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the facet whose attributes will be retrieved.',
        }),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        FilterAttributeRanges: Type.Optional(
          Type.Array(TypedLinkAttributeRangeSchema, {
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          }),
        ),
        FilterTypedLink: Type.Optional(
          Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
                ]),
              ),
              TypedLinkName: Type.Optional(
                Type.Intersect([
                  TypedLinkNameSchema,
                  Type.Any({ description: 'The unique name of the typed link facet.' }),
                ]),
              ),
            },
            {
              description:
                'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
            },
          ),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
        ConsistencyLevel: Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
            description: 'The consistency level to execute the request at.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        RangesOnIndexedValues: Type.Optional(
          Type.Array(ObjectAttributeRangeSchema, {
            description: 'Specifies the ranges of indexed values that you want to query.',
          }),
        ),
        IndexReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/managed',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SchemaArn: Type.Optional(
          Type.String({
            description:
              'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
        FacetFilter: Type.Optional(
          Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
                ]),
              ),
              FacetName: Type.Optional(
                Type.Intersect([
                  FacetNameSchema,
                  Type.Any({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
                ]),
              ),
            },
            { description: 'A facet.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
        IncludeAllLinksToEachParent: Type.Optional(
          Type.Boolean({
            description:
              'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        FilterAttributeRanges: Type.Optional(
          Type.Array(TypedLinkAttributeRangeSchema, {
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          }),
        ),
        FilterTypedLink: Type.Optional(
          Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
                ]),
              ),
              TypedLinkName: Type.Optional(
                Type.Intersect([
                  TypedLinkNameSchema,
                  Type.Any({ description: 'The unique name of the typed link facet.' }),
                ]),
              ),
            },
            {
              description:
                'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
            },
          ),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
        ConsistencyLevel: Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
            description: 'The consistency level to execute the request at.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
        'x-amz-consistency-level': Type.Optional(
          Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PolicyReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/published',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SchemaArn: Type.Optional(
          Type.String({
            description:
              'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/tags',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ResourceArn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
        NextToken: Type.Optional(
          Type.String({
            description:
              'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 50,
            description:
              'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          description: 'The unique name of the typed link facet.',
        }),
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        MaxResults: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to request the next page of results.' }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Version: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 10,
          description:
            'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
        }),
        MinorVersion: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 10,
            description:
              'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
          }),
        ),
        Name: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 32,
            description:
              'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SchemaFacet: Type.Object(
          {
            SchemaArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
              ]),
            ),
            FacetName: Type.Optional(
              Type.Intersect([
                FacetNameSchema,
                Type.Any({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
              ]),
            ),
          },
          { description: 'A facet.' },
        ),
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/add',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ResourceArn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
        Tags: Type.Array(TagSchema, { description: 'A list of tag key-value pairs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/remove',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ResourceArn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
        TagKeys: Type.Array(TagKeySchema, {
          description: 'Keys of the tag that need to be removed from the resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TypedLinkSpecifier: Type.Object(
          {
            TypedLinkFacet: Type.Optional(
              Type.Intersect([
                TypedLinkSchemaAndFacetNameSchema,
                Type.Any({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
              ]),
            ),
            SourceObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
              ]),
            ),
            TargetObjectReference: Type.Optional(
              Type.Intersect([
                ObjectReferenceSchema,
                Type.Any({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
              ]),
            ),
            IdentityAttributeValues: Type.Optional(
              Type.Intersect([
                AttributeNameAndValueListSchema,
                Type.Any({ description: 'Identifies the attribute value to update.' }),
              ]),
            ),
          },
          {
            description:
              'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          },
        ),
        AttributeUpdates: Type.Array(LinkAttributeUpdateSchema, {
          description: 'The attributes update structure.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectReference: Type.Object(
          {
            Selector: Type.Optional(
              Type.Intersect([
                SelectorObjectReferenceSchema,
                Type.Any({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
              ]),
            ),
          },
          { description: 'The reference that identifies an object.' },
        ),
        AttributeUpdates: Type.Array(ObjectAttributeUpdateSchema, {
          description: 'The attributes update structure.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 32,
          description: 'The name of the schema.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-data-partition': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          description: 'The unique name of the typed link facet.',
        }),
        AttributeUpdates: Type.Array(TypedLinkFacetAttributeUpdateSchema, {
          description: 'Attributes update structure.',
        }),
        IdentityAttributeOrder: Type.Array(AttributeNameSchema, {
          description:
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PublishedSchemaArn: Type.String({
          description: 'The revision of the published schema to upgrade the directory to.',
        }),
        DirectoryArn: Type.String({
          description: 'The ARN for the directory to which the upgraded schema will be applied.',
        }),
        DryRun: Type.Optional(
          Type.Boolean({
            description:
              'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DevelopmentSchemaArn: Type.String({
          description: 'The ARN of the development schema with the changes used for the upgrade.',
        }),
        PublishedSchemaArn: Type.String({
          description: 'The ARN of the published schema to be upgraded.',
        }),
        MinorVersion: Type.String({
          pattern: '^[a-zA-Z0-9._-]*$',
          minLength: 1,
          maxLength: 10,
          description:
            'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
        }),
        DryRun: Type.Optional(
          Type.Boolean({
            description:
              'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
