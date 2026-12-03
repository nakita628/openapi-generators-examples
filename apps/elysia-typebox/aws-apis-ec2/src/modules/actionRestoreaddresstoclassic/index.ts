import { Elysia, t } from 'elysia'
import { ActionRestoreaddresstoclassicModel } from './model'

export const actionRestoreaddresstoclassic = new Elysia()
  .get('/#Action=RestoreAddressToClassic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoreaddresstoclassicModel.GET_RestoreAddressToClassicQuery,
    headers: ActionRestoreaddresstoclassicModel.GET_RestoreAddressToClassicHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Restores an Elastic IP address that was previously moved to the EC2-VPC platform back to the EC2-Classic platform. You cannot move an Elastic IP address that was originally allocated for use in EC2-VPC. The Elastic IP address must not be associated with an instance or network interface.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_RestoreAddressToClassic',
    },
  })
  .post('/#Action=RestoreAddressToClassic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoreaddresstoclassicModel.POST_RestoreAddressToClassicQuery,
    headers: ActionRestoreaddresstoclassicModel.POST_RestoreAddressToClassicHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Restores an Elastic IP address that was previously moved to the EC2-VPC platform back to the EC2-Classic platform. You cannot move an Elastic IP address that was originally allocated for use in EC2-VPC. The Elastic IP address must not be associated with an instance or network interface.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_RestoreAddressToClassic',
    },
  })
