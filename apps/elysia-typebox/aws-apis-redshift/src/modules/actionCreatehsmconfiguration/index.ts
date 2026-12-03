import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatehsmconfigurationModel } from './model'

export const actionCreatehsmconfiguration = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateHsmConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatehsmconfigurationModel.GET_CreateHsmConfigurationQuery,
    headers: ActionCreatehsmconfigurationModel.GET_CreateHsmConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      operationId: 'GET_CreateHsmConfiguration',
    },
  })
  .post('/#Action=CreateHsmConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatehsmconfigurationModel.POST_CreateHsmConfigurationQuery,
    headers: ActionCreatehsmconfigurationModel.POST_CreateHsmConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      operationId: 'POST_CreateHsmConfiguration',
    },
  })
