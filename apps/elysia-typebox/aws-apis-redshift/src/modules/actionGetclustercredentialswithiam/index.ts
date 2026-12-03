import { Elysia, t } from 'elysia'
import { ActionGetclustercredentialswithiamModel } from './model'

export const actionGetclustercredentialswithiam = new Elysia()
  .get('/#Action=GetClusterCredentialsWithIAM', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetclustercredentialswithiamModel.GET_GetClusterCredentialsWithIAMQuery,
    headers: ActionGetclustercredentialswithiamModel.GET_GetClusterCredentialsWithIAMHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html">IAM Identities (users, user groups, and roles)</a> in the Amazon Web Services Identity and Access Management User Guide.</p> <p>The Identity and Access Management (IAM) identity that runs this operation must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using identity-based policies (IAM policies)</a> in the Amazon Redshift Cluster Management Guide. </p>',
      operationId: 'GET_GetClusterCredentialsWithIAM',
    },
  })
  .post('/#Action=GetClusterCredentialsWithIAM', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetclustercredentialswithiamModel.POST_GetClusterCredentialsWithIAMQuery,
    headers: ActionGetclustercredentialswithiamModel.POST_GetClusterCredentialsWithIAMHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html">IAM Identities (users, user groups, and roles)</a> in the Amazon Web Services Identity and Access Management User Guide.</p> <p>The Identity and Access Management (IAM) identity that runs this operation must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using identity-based policies (IAM policies)</a> in the Amazon Redshift Cluster Management Guide. </p>',
      operationId: 'POST_GetClusterCredentialsWithIAM',
    },
  })
