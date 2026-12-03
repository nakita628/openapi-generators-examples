import { t, type UnwrapSchema } from 'elysia'
import {
  ArnSchema,
  AttributeKeySchema,
  AttributeKeyAndValueSchema,
  AttributeNameSchema,
  AttributeNameAndValueSchema,
  AttributeNameAndValueListSchema,
  AttributeNameListSchema,
  BatchReadOperationSchema,
  BatchWriteOperationSchema,
  FacetAttributeSchema,
  FacetAttributeUpdateSchema,
  FacetNameSchema,
  LinkAttributeUpdateSchema,
  ObjectAttributeRangeSchema,
  ObjectAttributeUpdateSchema,
  ObjectReferenceSchema,
  SchemaFacetSchema,
  SelectorObjectReferenceSchema,
  TagSchema,
  TagKeySchema,
  TypedLinkAttributeDefinitionListSchema,
  TypedLinkAttributeRangeSchema,
  TypedLinkFacetAttributeUpdateSchema,
  TypedLinkNameSchema,
  TypedLinkSchemaAndFacetNameSchema,
} from '../../components/schemas'

export const AmazonclouddirectoryModel = {
  AddFacetToObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  AddFacetToObjectBody: t.Object({
    SchemaFacet: t.Object(
      {
        SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        FacetName: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
      },
      { description: 'A facet.' },
    ),
    ObjectAttributeList: t.Optional(
      t.Array(AttributeKeyAndValueSchema, {
        description: 'Attributes on the facet that you are adding to the object.',
      }),
    ),
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  ApplySchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ApplySchemaBody: t.Object({
    PublishedSchemaArn: t.String({
      description:
        'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
    }),
  }),
  AttachObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  AttachObjectBody: t.Object({
    ParentReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    ChildReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    LinkName: t.String({
      pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
      minLength: 1,
      maxLength: 64,
      description: 'The link name with which the child object is attached to the parent.',
    }),
  }),
  AttachPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  AttachPolicyBody: t.Object({
    PolicyReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  AttachToIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  AttachToIndexBody: t.Object({
    IndexReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    TargetReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  AttachTypedLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  AttachTypedLinkBody: t.Object({
    SourceObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    TargetObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    TypedLinkFacet: t.Object(
      {
        SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        TypedLinkName: t.Optional(t.Intersect([TypedLinkNameSchema, t.Unknown()])),
      },
      {
        description:
          'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
      },
    ),
    Attributes: t.Array(AttributeNameAndValueSchema, {
      description: 'A set of attributes that are associated with the typed link.',
    }),
  }),
  BatchReadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  BatchReadBody: t.Object({
    Operations: t.Array(BatchReadOperationSchema, {
      description: 'A list of operations that are part of the batch.',
    }),
  }),
  BatchWriteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  BatchWriteBody: t.Object({
    Operations: t.Array(BatchWriteOperationSchema, {
      description: 'A list of operations that are part of the batch.',
    }),
  }),
  CreateDirectoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  CreateDirectoryBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the <a>Directory</a>. Should be unique per account, per region.',
    }),
  }),
  CreateFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  CreateFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the <a>Facet</a>, which is unique for a given schema.',
    }),
    Attributes: t.Optional(
      t.Array(FacetAttributeSchema, {
        description: 'The attributes that are associated with the <a>Facet</a>.',
      }),
    ),
    ObjectType: t.Optional(
      t.UnionEnum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'], {
        description:
          '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    FacetStyle: t.Optional(
      t.UnionEnum(['STATIC', 'DYNAMIC'], {
        description:
          'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        default: undefined,
      }),
    ),
  }),
  CreateIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  CreateIndexBody: t.Object({
    OrderedIndexedAttributeList: t.Array(AttributeKeySchema, {
      description:
        'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
    }),
    IsUnique: t.Boolean({
      description:
        'Indicates whether the attribute that is being indexed has unique values or not.',
    }),
    ParentReference: t.Optional(
      t.Object(
        { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
        { description: 'The reference that identifies an object.' },
      ),
    ),
    LinkName: t.Optional(
      t.String({
        pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
        minLength: 1,
        maxLength: 64,
        description: 'The name of the link between the parent object and the index object.',
      }),
    ),
  }),
  CreateObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  CreateObjectBody: t.Object({
    SchemaFacets: t.Array(SchemaFacetSchema, {
      description:
        'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
    }),
    ObjectAttributeList: t.Optional(
      t.Array(AttributeKeyAndValueSchema, {
        description:
          'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
      }),
    ),
    ParentReference: t.Optional(
      t.Object(
        { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
        { description: 'The reference that identifies an object.' },
      ),
    ),
    LinkName: t.Optional(
      t.String({
        pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
        minLength: 1,
        maxLength: 64,
        description: 'The name of link that is used to attach this object to a parent.',
      }),
    ),
  }),
  CreateSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSchemaBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 32,
      description:
        'The name that is associated with the schema. This is unique to each account and in each region.',
    }),
  }),
  CreateTypedLinkFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  CreateTypedLinkFacetBody: t.Object({
    Facet: t.Object(
      {
        Name: t.Optional(t.Intersect([TypedLinkNameSchema, t.Unknown()])),
        Attributes: t.Optional(t.Intersect([TypedLinkAttributeDefinitionListSchema, t.Unknown()])),
        IdentityAttributeOrder: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
      },
      {
        description:
          'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
      },
    ),
  }),
  DeleteDirectoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DeleteFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DeleteFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the facet to delete.',
    }),
  }),
  DeleteObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DeleteObjectBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  DeleteSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DeleteTypedLinkFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DeleteTypedLinkFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      description: 'The unique name of the typed link facet.',
    }),
  }),
  DetachFromIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DetachFromIndexBody: t.Object({
    IndexReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    TargetReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  DetachObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DetachObjectBody: t.Object({
    ParentReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    LinkName: t.String({
      pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
      minLength: 1,
      maxLength: 64,
      description: 'The link name associated with the object that needs to be detached.',
    }),
  }),
  DetachPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DetachPolicyBody: t.Object({
    PolicyReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  DetachTypedLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  DetachTypedLinkBody: t.Object({
    TypedLinkSpecifier: t.Object(
      {
        TypedLinkFacet: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
        SourceObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        TargetObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        IdentityAttributeValues: t.Optional(
          t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
      },
    ),
  }),
  DisableDirectoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  EnableDirectoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  GetAppliedSchemaVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAppliedSchemaVersionBody: t.Object({
    SchemaArn: t.String({ description: 'The ARN of the applied schema.' }),
  }),
  GetDirectoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the facet.',
    }),
    AttributeUpdates: t.Optional(
      t.Array(FacetAttributeUpdateSchema, {
        description:
          'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
      }),
    ),
    ObjectType: t.Optional(
      t.UnionEnum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'], {
        description:
          'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        default: undefined,
      }),
    ),
  }),
  GetFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  GetFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the facet to retrieve.',
    }),
  }),
  GetLinkAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  GetLinkAttributesBody: t.Object({
    TypedLinkSpecifier: t.Object(
      {
        TypedLinkFacet: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
        SourceObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        TargetObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        IdentityAttributeValues: t.Optional(
          t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
      },
    ),
    AttributeNames: t.Array(AttributeNameSchema, {
      description: 'A list of attribute names whose values will be retrieved.',
    }),
    ConsistencyLevel: t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], {
        description: 'The consistency level at which to retrieve the attributes on a typed link.',
        default: undefined,
      }),
    ),
  }),
  GetObjectAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  GetObjectAttributesBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    SchemaFacet: t.Object(
      {
        SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        FacetName: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
      },
      { description: 'A facet.' },
    ),
    AttributeNames: t.Array(AttributeNameSchema, {
      description: 'List of attribute names whose values will be retrieved.',
    }),
  }),
  GetObjectInformationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  GetObjectInformationBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  PutSchemaFromJsonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  PutSchemaFromJsonBody: t.Object({
    Document: t.String({ description: 'The replacement JSON schema.' }),
  }),
  GetSchemaAsJsonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  GetTypedLinkFacetInformationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  GetTypedLinkFacetInformationBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      description: 'The unique name of the typed link facet.',
    }),
  }),
  ListAppliedSchemaArnsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAppliedSchemaArnsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAppliedSchemaArnsBody: t.Object({
    DirectoryArn: t.String({ description: 'The ARN of the directory you are listing.' }),
    SchemaArn: t.Optional(
      t.String({
        description:
          'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListAttachedIndicesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAttachedIndicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListAttachedIndicesBody: t.Object({
    TargetReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListDevelopmentSchemaArnsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDevelopmentSchemaArnsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDevelopmentSchemaArnsBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListDirectoriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDirectoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDirectoriesBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'DELETED'], {
        description:
          'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        default: undefined,
      }),
    ),
  }),
  ListFacetAttributesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFacetAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListFacetAttributesBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the facet whose attributes will be retrieved.',
    }),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListFacetNamesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFacetNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListFacetNamesBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListIncomingTypedLinksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListIncomingTypedLinksBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    FilterAttributeRanges: t.Optional(
      t.Array(TypedLinkAttributeRangeSchema, {
        description:
          'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
      }),
    ),
    FilterTypedLink: t.Optional(
      t.Object(
        {
          SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          TypedLinkName: t.Optional(t.Intersect([TypedLinkNameSchema, t.Unknown()])),
        },
        {
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        },
      ),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
    ConsistencyLevel: t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], {
        description: 'The consistency level to execute the request at.',
        default: undefined,
      }),
    ),
  }),
  ListIndexQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListIndexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListIndexBody: t.Object({
    RangesOnIndexedValues: t.Optional(
      t.Array(ObjectAttributeRangeSchema, {
        description: 'Specifies the ranges of indexed values that you want to query.',
      }),
    ),
    IndexReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
  }),
  ListManagedSchemaArnsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListManagedSchemaArnsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListManagedSchemaArnsBody: t.Object({
    SchemaArn: t.Optional(
      t.String({
        description:
          'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListObjectAttributesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListObjectAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListObjectAttributesBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
    FacetFilter: t.Optional(
      t.Object(
        {
          SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          FacetName: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
        },
        { description: 'A facet.' },
      ),
    ),
  }),
  ListObjectChildrenQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListObjectChildrenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListObjectChildrenBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
  }),
  ListObjectParentPathsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListObjectParentPathsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListObjectParentPathsBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
  }),
  ListObjectParentsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListObjectParentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListObjectParentsBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
    IncludeAllLinksToEachParent: t.Optional(
      t.Boolean({
        description:
          'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
      }),
    ),
  }),
  ListObjectPoliciesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListObjectPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListObjectPoliciesBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
  }),
  ListOutgoingTypedLinksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListOutgoingTypedLinksBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    FilterAttributeRanges: t.Optional(
      t.Array(TypedLinkAttributeRangeSchema, {
        description:
          'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
      }),
    ),
    FilterTypedLink: t.Optional(
      t.Object(
        {
          SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          TypedLinkName: t.Optional(t.Intersect([TypedLinkNameSchema, t.Unknown()])),
        },
        {
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        },
      ),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
    ConsistencyLevel: t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], {
        description: 'The consistency level to execute the request at.',
        default: undefined,
      }),
    ),
  }),
  ListPolicyAttachmentsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPolicyAttachmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
    'x-amz-consistency-level': t.Optional(
      t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], { default: undefined }),
    ),
  }),
  ListPolicyAttachmentsBody: t.Object({
    PolicyReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
  }),
  ListPublishedSchemaArnsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPublishedSchemaArnsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPublishedSchemaArnsBody: t.Object({
    SchemaArn: t.Optional(
      t.String({
        description:
          'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListTagsForResourceQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceBody: t.Object({
    ResourceArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    }),
    NextToken: t.Optional(
      t.String({
        description:
          'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 50,
        maximum: 9007199254740991,
        description:
          'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
      }),
    ),
  }),
  ListTypedLinkFacetAttributesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTypedLinkFacetAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListTypedLinkFacetAttributesBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      description: 'The unique name of the typed link facet.',
    }),
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  ListTypedLinkFacetNamesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTypedLinkFacetNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  ListTypedLinkFacetNamesBody: t.Object({
    NextToken: t.Optional(t.String({ description: 'The pagination token.' })),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to retrieve.',
      }),
    ),
  }),
  LookupPolicyQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  LookupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  LookupPolicyBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to request the next page of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      }),
    ),
  }),
  PublishSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  PublishSchemaBody: t.Object({
    Version: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 10,
      description:
        'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
    }),
    MinorVersion: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9._-]*$',
        minLength: 1,
        maxLength: 10,
        description:
          'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
      }),
    ),
    Name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9._-]*$',
        minLength: 1,
        maxLength: 32,
        description:
          'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
      }),
    ),
  }),
  RemoveFacetFromObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  RemoveFacetFromObjectBody: t.Object({
    SchemaFacet: t.Object(
      {
        SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        FacetName: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
      },
      { description: 'A facet.' },
    ),
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    ResourceArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    }),
    Tags: t.Array(TagSchema, { description: 'A list of tag key-value pairs.' }),
  }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    ResourceArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    }),
    TagKeys: t.Array(TagKeySchema, {
      description: 'Keys of the tag that need to be removed from the resource.',
    }),
  }),
  UpdateLinkAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateLinkAttributesBody: t.Object({
    TypedLinkSpecifier: t.Object(
      {
        TypedLinkFacet: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
        SourceObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        TargetObjectReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
        IdentityAttributeValues: t.Optional(
          t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
      },
    ),
    AttributeUpdates: t.Array(LinkAttributeUpdateSchema, {
      description: 'The attributes update structure.',
    }),
  }),
  UpdateObjectAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateObjectAttributesBody: t.Object({
    ObjectReference: t.Object(
      { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
      { description: 'The reference that identifies an object.' },
    ),
    AttributeUpdates: t.Array(ObjectAttributeUpdateSchema, {
      description: 'The attributes update structure.',
    }),
  }),
  UpdateSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateSchemaBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 32,
      description: 'The name of the schema.',
    }),
  }),
  UpdateTypedLinkFacetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-data-partition': t.String(),
  }),
  UpdateTypedLinkFacetBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      description: 'The unique name of the typed link facet.',
    }),
    AttributeUpdates: t.Array(TypedLinkFacetAttributeUpdateSchema, {
      description: 'Attributes update structure.',
    }),
    IdentityAttributeOrder: t.Array(AttributeNameSchema, {
      description:
        'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    }),
  }),
  UpgradeAppliedSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpgradeAppliedSchemaBody: t.Object({
    PublishedSchemaArn: t.String({
      description: 'The revision of the published schema to upgrade the directory to.',
    }),
    DirectoryArn: t.String({
      description: 'The ARN for the directory to which the upgraded schema will be applied.',
    }),
    DryRun: t.Optional(
      t.Boolean({
        description:
          'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
      }),
    ),
  }),
  UpgradePublishedSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpgradePublishedSchemaBody: t.Object({
    DevelopmentSchemaArn: t.String({
      description: 'The ARN of the development schema with the changes used for the upgrade.',
    }),
    PublishedSchemaArn: t.String({
      description: 'The ARN of the published schema to be upgraded.',
    }),
    MinorVersion: t.String({
      pattern: '^[a-zA-Z0-9._-]*$',
      minLength: 1,
      maxLength: 10,
      description:
        'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
    }),
    DryRun: t.Optional(
      t.Boolean({
        description:
          'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
      }),
    ),
  }),
} as const

export type AmazonclouddirectoryModel = {
  [k in keyof typeof AmazonclouddirectoryModel]: UnwrapSchema<(typeof AmazonclouddirectoryModel)[k]>
}
