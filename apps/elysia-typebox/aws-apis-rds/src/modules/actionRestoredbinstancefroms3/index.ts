import { Elysia, t } from 'elysia'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbinstancefroms3Model } from './model'

export const actionRestoredbinstancefroms3 = new Elysia()
  .model({ ProcessorFeature: ProcessorFeatureSchema, String: StringSchema, Tag: TagSchema })
  .get('/#Action=RestoreDBInstanceFromS3', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancefroms3Model.GET_RestoreDBInstanceFromS3Query,
    headers: ActionRestoredbinstancefroms3Model.GET_RestoreDBInstanceFromS3Headers,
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
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      operationId: 'GET_RestoreDBInstanceFromS3',
    },
  })
  .post('/#Action=RestoreDBInstanceFromS3', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancefroms3Model.POST_RestoreDBInstanceFromS3Query,
    headers: ActionRestoredbinstancefroms3Model.POST_RestoreDBInstanceFromS3Headers,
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
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      operationId: 'POST_RestoreDBInstanceFromS3',
    },
  })
