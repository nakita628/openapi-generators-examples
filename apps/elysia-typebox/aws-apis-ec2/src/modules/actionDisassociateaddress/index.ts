import { Elysia, t } from 'elysia'
import { ActionDisassociateaddressModel } from './model'

export const actionDisassociateaddress = new Elysia()
  .get('/#Action=DisassociateAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateaddressModel.GET_DisassociateAddressQuery,
    headers: ActionDisassociateaddressModel.GET_DisassociateAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an Elastic IP address from the instance or network interface it\'s associated with.</p> <p>An Elastic IP address is for use in either the EC2-Classic platform or in a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p>',
      operationId: 'GET_DisassociateAddress',
    },
  })
  .post('/#Action=DisassociateAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateaddressModel.POST_DisassociateAddressQuery,
    headers: ActionDisassociateaddressModel.POST_DisassociateAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an Elastic IP address from the instance or network interface it\'s associated with.</p> <p>An Elastic IP address is for use in either the EC2-Classic platform or in a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p>',
      operationId: 'POST_DisassociateAddress',
    },
  })
