import { Elysia, t } from 'elysia'
import { ActionCreatedefaultsubnetModel } from './model'

export const actionCreatedefaultsubnet = new Elysia()
  .get('/#Action=CreateDefaultSubnet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedefaultsubnetModel.GET_CreateDefaultSubnetQuery,
    headers: ActionCreatedefaultsubnetModel.GET_CreateDefaultSubnetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a default subnet with a size <code>/20</code> IPv4 CIDR block in the specified Availability Zone in your default VPC. You can have only one default subnet per Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html#create-default-subnet">Creating a default subnet</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_CreateDefaultSubnet',
    },
  })
  .post('/#Action=CreateDefaultSubnet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedefaultsubnetModel.POST_CreateDefaultSubnetQuery,
    headers: ActionCreatedefaultsubnetModel.POST_CreateDefaultSubnetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a default subnet with a size <code>/20</code> IPv4 CIDR block in the specified Availability Zone in your default VPC. You can have only one default subnet per Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html#create-default-subnet">Creating a default subnet</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_CreateDefaultSubnet',
    },
  })
