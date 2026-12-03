import { Elysia, t } from 'elysia'
import { ActionCancelconversiontaskModel } from './model'

export const actionCancelconversiontask = new Elysia()
  .get('/#Action=CancelConversionTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelconversiontaskModel.GET_CancelConversionTaskQuery,
    headers: ActionCancelconversiontaskModel.GET_CancelConversionTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/CommandLineReference/ec2-cli-vmimport-export.html">Importing a Virtual Machine Using the Amazon EC2 CLI</a>.</p>',
      operationId: 'GET_CancelConversionTask',
    },
  })
  .post('/#Action=CancelConversionTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelconversiontaskModel.POST_CancelConversionTaskQuery,
    headers: ActionCancelconversiontaskModel.POST_CancelConversionTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/CommandLineReference/ec2-cli-vmimport-export.html">Importing a Virtual Machine Using the Amazon EC2 CLI</a>.</p>',
      operationId: 'POST_CancelConversionTask',
    },
  })
