import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getParameterExamplesParam1Param2QueryKey(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
) {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', params, params2] as const
}

export function getParameterExamplesParam1Param2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getParameterExamplesParam1Param2QueryKey>
  >({
    queryKey: getParameterExamplesParam1Param2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .parameterExamples(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createParameterExamplesParam1Param2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.parameterExamples>[0],
  params2: () => Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getParameterExamplesParam1Param2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getParameterExamplesParam1Param2QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutParameterExamplesParam1Param2MutationKey() {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', 'PUT'] as const
}

export function getPutParameterExamplesParam1Param2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutParameterExamplesParam1Param2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameterExamples(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.parameterExamples>[0],
  params2: () => Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutParameterExamplesParam1Param2MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchParameterExamplesParam1Param2MutationKey() {
  return ['parameterExamples', '/parameterExamples/{param1}/{param2}', 'PATCH'] as const
}

export function getPatchParameterExamplesParam1Param2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.parameterExamples>[0],
  params2: Parameters<ReturnType<typeof client.parameterExamples>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchParameterExamplesParam1Param2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameterExamples(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchParameterExamplesParam1Param2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.parameterExamples>[0],
  params2: () => Parameters<ReturnType<typeof client.parameterExamples>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.parameterExamples>>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchParameterExamplesParam1Param2MutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRequestBodyMutationKey() {
  return ['requestBody', '/requestBody', 'PUT'] as const
}

export function getPutRequestBodyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestBody.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestBody.put>[0]
      options?: Parameters<typeof client.requestBody.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRequestBodyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestBody.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.requestBody.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.requestBody.put>[0]
            options?: Parameters<typeof client.requestBody.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRequestBodyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRequestBodyMutationKey() {
  return ['requestBody', '/requestBody', 'POST'] as const
}

export function getPostRequestBodyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestBody.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestBody.post>[0]
      options?: Parameters<typeof client.requestBody.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestBodyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestBody.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.requestBody.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.requestBody.post>[0]
            options?: Parameters<typeof client.requestBody.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestBodyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRequestBodyMutationKey() {
  return ['requestBody', '/requestBody', 'PATCH'] as const
}

export function getPatchRequestBodyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestBody.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestBody.patch>[0]
      options?: Parameters<typeof client.requestBody.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRequestBodyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestBody.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRequestBody<
  TError = Exclude<Awaited<ReturnType<typeof client.requestBody.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.requestBody.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.requestBody.patch>[0]
            options?: Parameters<typeof client.requestBody.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRequestBodyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRequestBodyPrimitiveExampleMutationKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'PUT'] as const
}

export function getPutRequestBodyPrimitiveExampleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['put']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRequestBodyPrimitiveExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['requestBody-primitive-example'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['requestBody-primitive-example']['put']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRequestBodyPrimitiveExampleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRequestBodyPrimitiveExampleMutationKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'POST'] as const
}

export function getPostRequestBodyPrimitiveExampleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestBodyPrimitiveExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['requestBody-primitive-example'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['requestBody-primitive-example']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestBodyPrimitiveExampleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRequestBodyPrimitiveExampleMutationKey() {
  return ['requestBody-primitive-example', '/requestBody-primitive-example', 'PATCH'] as const
}

export function getPatchRequestBodyPrimitiveExampleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[0]
      options?: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRequestBodyPrimitiveExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['requestBody-primitive-example'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRequestBodyPrimitiveExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['requestBody-primitive-example']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[0]
            options?: Parameters<(typeof client)['requestBody-primitive-example']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRequestBodyPrimitiveExampleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRequestBodyMultiMediaTypesMutationKey() {
  return ['requestBody-multi-media-types', '/requestBody-multi-media-types', 'POST'] as const
}

export function getPostRequestBodyMultiMediaTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestBodyMultiMediaTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['requestBody-multi-media-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestBodyMultiMediaTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['requestBody-multi-media-types']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-multi-media-types']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestBodyMultiMediaTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRequestBodyFormDataExampleMutationKey() {
  return ['requestBody-form-data-example', '/requestBody-form-data-example', 'POST'] as const
}

export function getPostRequestBodyFormDataExampleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['requestBody-form-data-example']['post']>[0]
      options?: Parameters<(typeof client)['requestBody-form-data-example']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestBodyFormDataExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['requestBody-form-data-example'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestBodyFormDataExample<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['requestBody-form-data-example']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['requestBody-form-data-example']['post']>[0]
            options?: Parameters<(typeof client)['requestBody-form-data-example']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestBodyFormDataExampleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
