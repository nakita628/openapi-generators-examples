import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getParameterExamplesKey() {
  return ['parameterExamples'] as const
}

export function getRequestBodyKey() {
  return ['requestBody'] as const
}

export function getRequestBodyFormDataExampleKey() {
  return ['requestBody-form-data-example'] as const
}

export function getRequestBodyMultiMediaTypesKey() {
  return ['requestBody-multi-media-types'] as const
}

export function getRequestBodyPrimitiveExampleKey() {
  return ['requestBody-primitive-example'] as const
}

export function getGetParameterExamplesParam1Param2Key(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
) {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', params, params2] as const
}

export function useGetParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetParameterExamplesParam1Param2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.parameterExamples(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetParameterExamplesParam1Param2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.parameterExamples(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutParameterExamplesParam1Param2Key() {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', 'PUT'] as const
}

export function usePutParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutParameterExamplesParam1Param2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .parameterExamples(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchParameterExamplesParam1Param2Key() {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', 'PATCH'] as const
}

export function usePatchParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchParameterExamplesParam1Param2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .parameterExamples(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRequestBodyKey() {
  return ['requestBody', '/requestBody', 'PUT'] as const
}

export function usePutRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.requestBody.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.requestBody.put>[0]
      options?: Parameters<typeof client.requestBody.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRequestBodyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.requestBody.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.requestBody.put>[0]
        options?: Parameters<typeof client.requestBody.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.requestBody.put>[0]
            options?: Parameters<typeof client.requestBody.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.requestBody.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRequestBodyKey() {
  return ['requestBody', '/requestBody', 'POST'] as const
}

export function usePostRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.requestBody.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.requestBody.post>[0]
      options?: Parameters<typeof client.requestBody.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestBodyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.requestBody.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.requestBody.post>[0]
        options?: Parameters<typeof client.requestBody.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.requestBody.post>[0]
            options?: Parameters<typeof client.requestBody.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.requestBody.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRequestBodyKey() {
  return ['requestBody', '/requestBody', 'PATCH'] as const
}

export function usePatchRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.requestBody.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.requestBody.patch>[0]
      options?: Parameters<typeof client.requestBody.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRequestBodyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.requestBody.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.requestBody.patch>[0]
        options?: Parameters<typeof client.requestBody.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.requestBody.patch>[0]
            options?: Parameters<typeof client.requestBody.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.requestBody.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRequestBodyPrimitiveExampleKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'PUT'] as const
}

export function usePutRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['put']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRequestBodyPrimitiveExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['requestBody-primitive-example']['put']>[0]
        options?: Parameters<(typeof client)['requestBody-primitive-example']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['requestBody-primitive-example']['put']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['requestBody-primitive-example'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRequestBodyPrimitiveExampleKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'POST'] as const
}

export function usePostRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestBodyPrimitiveExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['requestBody-primitive-example']['post']>[0]
        options?: Parameters<(typeof client)['requestBody-primitive-example']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['requestBody-primitive-example']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['requestBody-primitive-example'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRequestBodyPrimitiveExampleKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'PATCH'] as const
}

export function usePatchRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRequestBodyPrimitiveExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[0]
        options?: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['requestBody-primitive-example'].patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRequestBodyMultiMediaTypesKey() {
  return ['requestBody-multi-media-types', '/requestBody-multi-media-types', 'POST'] as const
}

export function usePostRequestBodyMultiMediaTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestBodyMultiMediaTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[0]
        options?: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['requestBody-multi-media-types'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRequestBodyFormDataExampleKey() {
  return ['requestBody-form-data-example', '/requestBody-form-data-example', 'POST'] as const
}

export function usePostRequestBodyFormDataExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['requestBody-form-data-example']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-form-data-example']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestBodyFormDataExampleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['requestBody-form-data-example']['post']>[0]
        options?: Parameters<(typeof client)['requestBody-form-data-example']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['requestBody-form-data-example']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-form-data-example']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['requestBody-form-data-example'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
