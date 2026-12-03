import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  DateArrayOptionsSchema,
  DateOptionsSchema,
  DoubleSchema,
  DoubleArrayOptionsSchema,
  DoubleOptionsSchema,
  DynamicFieldNameSchema,
  FieldNameSchema,
  FieldNameCommaListSchema,
  FieldValueSchema,
  IndexFieldTypeSchema,
  IntArrayOptionsSchema,
  IntOptionsSchema,
  LatLonOptionsSchema,
  LiteralArrayOptionsSchema,
  LiteralOptionsSchema,
  LongSchema,
  TextArrayOptionsSchema,
  TextOptionsSchema,
  WordSchema,
} from '../../components/schemas'
import { ActionDefineindexfieldModel } from './model'

export const actionDefineindexfield = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateArrayOptions: DateArrayOptionsSchema,
    DateOptions: DateOptionsSchema,
    Double: DoubleSchema,
    DoubleArrayOptions: DoubleArrayOptionsSchema,
    DoubleOptions: DoubleOptionsSchema,
    DynamicFieldName: DynamicFieldNameSchema,
    FieldName: FieldNameSchema,
    FieldNameCommaList: FieldNameCommaListSchema,
    FieldValue: FieldValueSchema,
    IndexFieldType: IndexFieldTypeSchema,
    IntArrayOptions: IntArrayOptionsSchema,
    IntOptions: IntOptionsSchema,
    LatLonOptions: LatLonOptionsSchema,
    LiteralArrayOptions: LiteralArrayOptionsSchema,
    LiteralOptions: LiteralOptionsSchema,
    Long: LongSchema,
    TextArrayOptions: TextArrayOptionsSchema,
    TextOptions: TextOptionsSchema,
    Word: WordSchema,
  })
  .get('/#Action=DefineIndexField', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineindexfieldModel.GET_DefineIndexFieldQuery,
    headers: ActionDefineindexfieldModel.GET_DefineIndexFieldHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'GET_DefineIndexField',
    },
  })
  .post('/#Action=DefineIndexField', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineindexfieldModel.POST_DefineIndexFieldQuery,
    headers: ActionDefineindexfieldModel.POST_DefineIndexFieldHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'POST_DefineIndexField',
    },
  })
