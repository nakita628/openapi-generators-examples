import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1FormsKey() {
  return ['v1', '/v1/forms', 'POST'] as const
}

export function usePostV1Forms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.forms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.forms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.forms.post>[0]
      options?: Parameters<typeof client.v1.forms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FormsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.forms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.forms.post>[0]
        options?: Parameters<typeof client.v1.forms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.forms.post>[0]
            options?: Parameters<typeof client.v1.forms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FormsFormIdKey(params: Parameters<typeof client.v1.forms>[0]) {
  return ['v1', '/v1/forms/{formId}', params] as const
}

export function useGetV1FormsFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FormsFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FormsFormIdResponsesKey(
  params: Parameters<typeof client.v1.forms>[0],
  options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/forms/{formId}/responses', params, keyArgs] as const
}

export function useGetV1FormsFormIdResponses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FormsFormIdResponses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FormsFormIdResponsesResponseIdKey(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
) {
  return ['v1', '/v1/forms/{formId}/responses/{responseId}', params, params2] as const
}

export function useGetV1FormsFormIdResponsesResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdResponsesResponseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).responses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FormsFormIdResponsesResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdResponsesResponseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).responses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FormsFormIdWatchesKey(params: Parameters<typeof client.v1.forms>[0]) {
  return ['v1', '/v1/forms/{formId}/watches', params] as const
}

export function useGetV1FormsFormIdWatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdWatchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).watches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FormsFormIdWatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FormsFormIdWatchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.forms(params).watches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FormsFormIdWatchesKey() {
  return ['v1', '/v1/forms/{formId}/watches', 'POST'] as const
}

export function usePostV1FormsFormIdWatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FormsFormIdWatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forms(params).watches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FormsFormIdWatchesWatchIdKey() {
  return ['v1', '/v1/forms/{formId}/watches/{watchId}', 'DELETE'] as const
}

export function useDeleteV1FormsFormIdWatchesWatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['watches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FormsFormIdWatchesWatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .forms(params)
          .watches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
