import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFormKey() {
  return ['form'] as const
}

export function getPutFormPrimitiveKey() {
  return ['form', '/form/primitive', 'PUT'] as const
}

export function usePutFormPrimitive<
  TError = Exclude<Awaited<ReturnType<typeof client.form.primitive.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.form.primitive.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.form.primitive.put>[0]
      options?: Parameters<typeof client.form.primitive.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFormPrimitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.form.primitive.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.form.primitive.put>[0]
        options?: Parameters<typeof client.form.primitive.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.form.primitive.put>[0]
            options?: Parameters<typeof client.form.primitive.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.form.primitive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
