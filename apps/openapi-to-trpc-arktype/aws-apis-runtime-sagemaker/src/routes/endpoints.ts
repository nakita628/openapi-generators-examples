import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvokeEndpointAsyncOutputSchema, InvokeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  postEndpointsEndpointNameInvocations: t.procedure
    .input(
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Body: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
          )
          .describe(
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          ),
      }),
    )
    .output(InvokeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation: t.procedure
    .input(
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    )
    .output(InvokeEndpointAsyncOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
