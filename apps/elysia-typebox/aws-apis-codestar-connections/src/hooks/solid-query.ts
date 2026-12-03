import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceMutationOptions<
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

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostMutationKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    'POST',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostMutationOptions<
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
