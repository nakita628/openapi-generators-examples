import { Elysia, t } from 'elysia'
import {
  DocumentSuggesterOptionsSchema,
  FieldNameSchema,
  StandardNameSchema,
  StringSchema,
  SuggesterFuzzyMatchingSchema,
} from '../../components/schemas'
import { ActionDefinesuggesterModel } from './model'

export const actionDefinesuggester = new Elysia()
  .model({
    DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
    FieldName: FieldNameSchema,
    StandardName: StandardNameSchema,
    String: StringSchema,
    SuggesterFuzzyMatching: SuggesterFuzzyMatchingSchema,
  })
  .get('/#Action=DefineSuggester', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefinesuggesterModel.GET_DefineSuggesterQuery,
    headers: ActionDefinesuggesterModel.GET_DefineSuggesterHeaders,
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
        'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DefineSuggester',
    },
  })
  .post('/#Action=DefineSuggester', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefinesuggesterModel.POST_DefineSuggesterQuery,
    headers: ActionDefinesuggesterModel.POST_DefineSuggesterHeaders,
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
        'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DefineSuggester',
    },
  })
