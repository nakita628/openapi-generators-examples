import { Elysia, t } from 'elysia'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  LogTypeListSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifydbclusterModel } from './model'

export const actionModifydbcluster = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    DoubleOptional: DoubleOptionalSchema,
    IntegerOptional: IntegerOptionalSchema,
    LogTypeList: LogTypeListSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterModel.GET_ModifyDBClusterQuery,
    headers: ActionModifydbclusterModel.GET_ModifyDBClusterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_ModifyDBCluster',
    },
  })
  .post('/#Action=ModifyDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterModel.POST_ModifyDBClusterQuery,
    headers: ActionModifydbclusterModel.POST_ModifyDBClusterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_ModifyDBCluster',
    },
  })
